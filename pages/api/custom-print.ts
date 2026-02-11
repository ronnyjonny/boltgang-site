// pages/api/custom-print.ts
import type { NextApiRequest, NextApiResponse } from "next";
import formidable, { File } from "formidable";
import fs from "fs";
import nodemailer from "nodemailer";

export const config = {
  api: { bodyParser: false },
};

type ParsedFiles = File | File[];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    // Parse form
    const form = formidable({
      multiples: true,
      keepExtensions: true,
      allowEmptyFiles: true
    });

    const { fields, files } = await new Promise<{ fields: formidable.Fields; files: formidable.Files }>(
      (resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) reject(err);
          else resolve({ fields, files });
        });
      }
    );

    const getField = (key: string) =>
      Array.isArray(fields[key]) ? fields[key][0] : fields[key] || "";

    const getMulti = (key: string) =>
      Array.isArray(fields[key]) ? fields[key] : fields[key] ? [fields[key]] : [];

    // Extract fields
    const contactName = getField("contactName");
    const email = getField("email");
    const phone = getField("phone");

    const garmentType = getField("garmentType"); // t-shirt, hoodie, etc.
    const garmentColor = getField("garmentColor");
    const quantities = getField("quantities");

    const turnaround = getField("turnaround");

    const specialNotes = getField("specialNotes");

    // Handle uploaded files
    const uploadedFiles = files.files as ParsedFiles;
    const fileArray = Array.isArray(uploadedFiles)
      ? uploadedFiles
      : uploadedFiles
      ? [uploadedFiles]
      : [];

    const attachments = await Promise.all(
      fileArray.map(async (file) => {
        const content = await fs.promises.readFile(file.filepath);
        return {
          filename: file.originalFilename || "upload",
          content,
        };
      })
    ).catch(() => []);

    // Build email body
    const lines = [
      "🟡 NEW CUSTOM PRINT REQUEST",
      "",
      `Name: ${contactName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      `Garment Type: ${garmentType}`,
      `Garment Color: ${garmentColor}`,
      `Quantities: ${quantities}`,
      "",
      `Turnaround: ${turnaround}`,
      "",
      "Special Notes:",
      specialNotes || "None",
      "",
      fileArray.length > 0
        ? `Attached Files (${fileArray.length})`
        : "No files uploaded",
    ];

    // EMAIL SETUP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER!,
        pass: process.env.GMAIL_APP_PASSWORD!,
      },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER!,
      to: "timothy.shears@boltgangprinting.com",
      subject: "New Custom Print Order – Bolt Gang Printing",
      text: lines.join("\n"),
      attachments,
    });

    // remove temp files
    for (const file of fileArray) {
      try {
        await fs.promises.unlink(file.filepath);
      } catch {}
    }

    return res.redirect(302, "/thank-you");
  } catch (err: any) {
    console.error("Custom Print API error:", err);
    return res.status(500).json({ error: "Server error", detail: String(err) });
  }
}