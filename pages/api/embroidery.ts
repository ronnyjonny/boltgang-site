// pages/api/embroidery.ts
import type { NextApiRequest, NextApiResponse } from "next";
import formidable, { File } from "formidable";
import fs from "fs";
import nodemailer from "nodemailer";

export const config = {
  api: {
    bodyParser: false, // important: let formidable handle it
  },
};

type ParsedFiles = File | File[];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const form = formidable({
    multiples: true,
    keepExtensions: true,
    allowEmptyFiles: true, // 👈 this is the important part
  });

    const { fields, files } = await new Promise<{
      fields: formidable.Fields;
      files: formidable.Files;
    }>((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    // ---- Extract fields ----
    const typedFields = fields as Record<string, any>;

    const getField = (name: string): string => {
      const v = typedFields[name];
      if (Array.isArray(v)) return (v[0] as string) || "";
      if (typeof v === "string") return v;
      return "";
    };

    const getMulti = (name: string): string[] => {
      const v = typedFields[name];
      if (!v) return [];
      if (Array.isArray(v)) return v.map((item) => String(item));
      return [String(v)];
    };

    const formType = getField("formType") || "embroidery";
    const fileStatus = getField("fileStatus"); // has-stitch / needs-digitizing
    const companyName = getField("companyName");
    const contactName = getField("contactName");
    const phone = getField("phone");
    const email = getField("email");
    const turnaround = getField("turnaround");
    const designName = getField("designName");
    const designSizeOption = getField("designSizeOption");
    const widthInches = getField("widthInches");
    const heightInches = getField("heightInches");
    const garmentTypes = getMulti("garmentTypes").join(", ");
    const placements = getMulti("placements").join(", ");
    const garmentMaterial = getField("garmentMaterial");
    const garmentColor = getField("garmentColor");
    const specialtyElements = getMulti("specialtyElements").join(", ");
    const specialNotes = getField("specialNotes");
    const fileInfo = getField("fileInfo");

    // ---- Collect uploaded files ----
    const uploaded = files["files"] as ParsedFiles | undefined;
    const uploadedArray: File[] = uploaded
      ? Array.isArray(uploaded)
        ? uploaded
        : [uploaded]
      : [];

    // ---- Build email text ----
    const lines = [
      `New ${formType.toUpperCase()} request`,
      "",
      `Form Type: ${formType}`,
      `File Status: ${fileStatus}`,
      "",
      `Company: ${companyName}`,
      `Contact: ${contactName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      "",
      `Turnaround: ${turnaround || "(not set / only when digitizing)"}`,
      "",
      `Design Name: ${designName}`,
      `Design Size: ${designSizeOption}`,
      `Width (in): ${widthInches}`,
      `Height (in): ${heightInches}`,
      "",
      `Garment Types: ${garmentTypes}`,
      `Placements: ${placements}`,
      `Material: ${garmentMaterial}`,
      `Color: ${garmentColor}`,
      "",
      `Specialty Elements: ${specialtyElements}`,
      "",
      `Special Notes: ${specialNotes}`,
      "",
      `File / Link field: ${fileInfo}`,
      "",
      `Uploaded files count: ${uploadedArray.length}`,
    ];

    const textBody = lines.join("\n");

    // ---- Nodemailer transport (re-use your SMTP env vars) ----
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const attachments =
      uploadedArray.map((file) => ({
        filename: file.originalFilename || "file",
        path: file.filepath, // Nodemailer will read and send, then we can delete
      })) || [];

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.SMTP_TO || process.env.SMTP_FROM || process.env.SMTP_USER,
      subject: `New Embroidery / Digitizing Request – ${companyName || contactName}`,
      text: textBody,
      attachments,
    });

    // optional: delete temp files after send
    for (const f of uploadedArray) {
      try {
        fs.unlinkSync(f.filepath);
      } catch {
        // ignore
      }
    }

    // ---- Redirect to thank-you page ----
    res.writeHead(302, { Location: "/thank-you" });
    res.end();
  } catch (err: any) {
    console.error("Embroidery API error:", err);
    return res.status(500).json({ error: "Server error", detail: String(err) });
  }
}