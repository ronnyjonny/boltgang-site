// pages/api/form-submit.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import formidable, { File as FormidableFile, Fields } from "formidable";
import fs from "fs";
import nodemailer from "nodemailer";

export const config = {
  api: {
    bodyParser: false, // we use formidable for multipart
  },
};

// ---------- S3 CLIENT ----------
const s3 = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

async function uploadToS3(file: FormidableFile, folder: string) {
  const bucket = process.env.AWS_S3_BUCKET!;
  const fileStream = fs.createReadStream(file.filepath);

  const key = `${folder}/${Date.now()}-${file.originalFilename}`;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: fileStream,
    ContentType: file.mimetype || "application/octet-stream",
  });

  await s3.send(command);

  // Public-style URL (if bucket is public or via CDN)
  return `https://${bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
}

// ---------- EMAIL SENDER ----------
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendNotificationEmail(options: {
  formType: string;
  fields: Fields;
  fileInfos: { filename: string; url: string; isPng: boolean }[];
}) {
  const { formType, fields, fileInfos } = options;

  const to = process.env.SMTP_TO || process.env.SMTP_USER!;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER!;

  // Simple helper to get string value from formidable Fields
  const get = (name: string) => {
    const v = fields[name];
    if (!v) return "";
    if (Array.isArray(v)) return String(v[0]);
    return String(v);
  };

  const customerName =
    get("contactName") ||
    get("companyName") ||
    get("name") ||
    "Unknown Customer";

  const artWarnings = fileInfos
    .filter((f) => !f.isPng)
    .map((f) => `• ${f.filename} (NOT PNG → art/digitizing fee)`)
    .join("<br>");

  const fileListHtml =
    fileInfos.length === 0
      ? "<p>No artwork files uploaded.</p>"
      : `<ul>${fileInfos
          .map(
            (f) =>
              `<li><a href="${f.url}">${f.filename}</a>${
                f.isPng ? "" : " — <strong>NOT PNG</strong>"
              }</li>`
          )
          .join("")}</ul>`;

  const html = `
    <h2>New ${formType} submission</h2>
    <p><strong>Customer:</strong> ${customerName}</p>
    <p><strong>Form type:</strong> ${formType}</p>

    <h3>All Fields</h3>
    <pre style="background:#111;color:#eee;padding:12px;border-radius:6px;white-space:pre-wrap;">
${JSON.stringify(fields, null, 2)}
    </pre>

    <h3>Artwork Files</h3>
    ${fileListHtml}

    ${
      artWarnings
        ? `<h3 style="color:#ffcc00;">Art / Digitizing Fee Flag</h3><p>${artWarnings}</p>`
        : ""
    }

    <p style="margin-top:20px;font-size:12px;color:#888;">
      Sent automatically from BoltGangPrinting.com
    </p>
  `;

  await transporter.sendMail({
    from,
    to,
    subject: `New ${formType} submission from ${customerName}`,
    html,
  });
}

// ---------- MAIN HANDLER ----------
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const form = formidable({
    multiples: true,
    keepExtensions: true,
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Form parse error:", err);
      return res.status(400).json({ error: "Failed to parse form data" });
    }

    const formTypeField = fields.formType;
    const formType =
      (Array.isArray(formTypeField)
        ? String(formTypeField[0])
        : String(formTypeField || "Unknown")) || "Unknown";

    try {
      // Collect all file fields (artwork, stitch files, etc.)
      const fileInfos: { filename: string; url: string; isPng: boolean }[] = [];

      for (const [key, value] of Object.entries(files)) {
        const fileArray = Array.isArray(value) ? value : [value];

        for (const file of fileArray) {
          if (!file) continue;
          const f = file as FormidableFile;

          // Upload to S3 under folder by form type
          const url = await uploadToS3(f, formType.toLowerCase().replace(/\s+/g, "-"));

          const originalName = f.originalFilename || "file";
          const isPng =
            f.mimetype === "image/png" ||
            originalName.toLowerCase().endsWith(".png");

          fileInfos.push({
            filename: originalName,
            url,
            isPng,
          });

          // Clean up temp file on server
          try {
            fs.unlinkSync(f.filepath);
          } catch {
            // ignore
          }
        }
      }

      // Send summary email
      await sendNotificationEmail({ formType, fields, fileInfos });

      return res.status(200).json({ success: true });
    } catch (e) {
      console.error("Error handling form submit:", e);
      return res.status(500).json({ error: "Internal server error" });
    }
  });
}