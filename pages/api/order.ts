// pages/api/order.ts
import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import nodemailer from "nodemailer";

export const config = {
  api: {
    bodyParser: false, // use formidable for multipart/form-data
  },
};

// Type for a normalized uploaded file we send to Apps Script
interface UploadedFilePayload {
  filename: string;
  mimeType: string;
  contentBase64: string;
  isPng: boolean;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const form = formidable({
    multiples: true,
    keepExtensions: true,
    allowEmptyFiles: true,
    minFileSize: 0,
    maxFiles: 10, // allow up to 10 artwork files across all fields
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Form parse error:", err);
      return res.status(500).json({ error: "Error parsing form" });
    }

    try {
      const f = fields as Record<string, any>;

      // ----- Generic fields shared across all forms -----
      const name = (f.name || f.contactName || f.customerName || "") as string;
      const email = (f.email || f.eMail || "") as string;
      const phone = (f.phone || f.phoneNumber || "") as string;
      const company = (f.company || f.business || f.team || "") as string;

      // formSource is an optional hidden field you can set per form, e.g.
      // "Custom Print Order", "DTF Gang Sheet", "Embroidery & Digitizing".
      const formSource = (f.formSource || "Unknown Form") as string;

      // orderType is another optional hidden field or select, e.g.
      // "DTF Gang Sheet", "Custom Apparel", "Embroidery".
      const orderType = (f.orderType || "") as string;

      // Any other fields we just dump into the summary for now
      const dueDate = (f.dueDate || f.needBy || "") as string;
      const notes = (f.notes || f.specialNotes || "") as string;

      // Sizes & quantities (these may or may not exist depending on the form)
      const sizeSmall = f.sizeSmall || f.qtyS || 0;
      const sizeMedium = f.sizeMedium || f.qtyM || 0;
      const sizeLarge = f.sizeLarge || f.qtyL || 0;
      const sizeXL = f.sizeXL || f.qtyXL || 0;
      const size2XL = f.size2XL || f.qty2XL || 0;
      const size3XL = f.size3XL || f.qty3XL || 0;

      const garmentType = (f.garmentType || f.garmentTypes || "") as string;
      const garmentMaterial = (f.garmentMaterial || "") as string;
      const garmentColor = (f.garmentColor || f.garmentColors || "") as string;

      const placements = f.placements;
      const designName = (f.designName || "") as string;
      const designSizeChoice = (f.designSize || "") as string;
      const designWidthInches = (f.designWidth || f.widthInches || "") as string;
      const designHeightInches = (f.designHeight || f.heightInches || "") as string;

      // Turnaround choice (optional; text only)
      const turnaround = (f.turnaround || f.requestedTurnaround || "") as string;

      // ---------- FILES: normalize + basic artwork validation ----------
      const fileArray: any[] = [];
      Object.values(files || {}).forEach((value) => {
        if (!value) return;
        if (Array.isArray(value)) {
          fileArray.push(...value);
        } else {
          fileArray.push(value);
        }
      });

      console.log("FORMIDABLE FILES OBJECT >>>", files);
      console.log("fileArray length >>>", fileArray.length);

      const filesForSheets: UploadedFilePayload[] = fileArray
        .filter(
          (file) =>
            file &&
            file.filepath &&
            typeof file.size === "number" &&
            file.size > 0
        )
        .map((file) => {
          const buffer = fs.readFileSync(file.filepath);
          const contentBase64 = buffer.toString("base64");

          const originalName = (file.originalFilename || "file") as string;
          const mimeType = (file.mimetype || "application/octet-stream") as string;

          const isPng =
            mimeType === "image/png" ||
            originalName.toLowerCase().endsWith(".png");

          return {
            filename: originalName,
            mimeType,
            contentBase64,
            isPng,
          };
        });

      const anyNonPng = filesForSheets.some((f) => !f.isPng);

      // ---------- Build summary text (what you see in email & Sheet) ----------
      const lines: string[] = [];

      lines.push("New Bolt Gang Printing Order");
      lines.push("====================================");
      lines.push("");
      lines.push(`Form Source: ${formSource}`);
      lines.push(`Order Type: ${orderType}`);
      lines.push("");
      lines.push(`Name: ${name}`);
      lines.push(`Email: ${email}`);
      lines.push(`Phone: ${phone}`);
      lines.push(`Business / Team: ${company}`);
      lines.push("");

      if (turnaround) {
        lines.push(`Requested Turnaround: ${turnaround}`);
        lines.push("");
      }

      if (designName || designSizeChoice || designWidthInches || designHeightInches) {
        lines.push("Design Details:");
        if (designName) lines.push(`  Design Name: ${designName}`);
        if (designSizeChoice) lines.push(`  Size Choice: ${designSizeChoice}`);
        if (designWidthInches || designHeightInches) {
          lines.push(
            `  Size (in): ${designWidthInches || "?"} W x ${
              designHeightInches || "?"
            } H`
          );
        }
        lines.push("");
      }

      if (garmentType || garmentMaterial || garmentColor) {
        lines.push("Garment Details:");
        if (garmentType) lines.push(`  Type(s): ${garmentType}`);
        if (garmentMaterial) lines.push(`  Material: ${garmentMaterial}`);
        if (garmentColor) lines.push(`  Color(s): ${garmentColor}`);
        lines.push("");
      }

      const totalQuantity =
        Number(sizeSmall || 0) +
        Number(sizeMedium || 0) +
        Number(sizeLarge || 0) +
        Number(sizeXL || 0) +
        Number(size2XL || 0) +
        Number(size3XL || 0);

      if (
        totalQuantity > 0 ||
        sizeSmall ||
        sizeMedium ||
        sizeLarge ||
        sizeXL ||
        size2XL ||
        size3XL
      ) {
        lines.push("Quantities:");
        lines.push(
          `  S: ${sizeSmall || 0}, M: ${sizeMedium || 0}, L: ${
            sizeLarge || 0
          }, XL: ${sizeXL || 0}, 2XL: ${size2XL || 0}, 3XL: ${size3XL || 0}`
        );
        lines.push(`  Total Qty: ${totalQuantity}`);
        lines.push("");
      }

      lines.push("Placements:");
      if (placements) {
        const placementList = Array.isArray(placements) ? placements : [placements];
        placementList.forEach((p: any) => lines.push(`  - ${p}`));
      } else {
        lines.push("  (none specified)");
      }
      lines.push("");

      if (dueDate) {
        lines.push(`Need-By Date: ${dueDate}`);
        lines.push("");
      }

      // Artwork / file summary
      lines.push("Artwork Files:");
      if (filesForSheets.length === 0) {
        lines.push("  (no files uploaded)");
      } else {
        filesForSheets.forEach((file) => {
          lines.push(
            `  - ${file.filename} [${file.mimeType}] (PNG: ${file.isPng ? "yes" : "no"})`
          );
        });
      }
      lines.push("");

      if (anyNonPng) {
        lines.push(
          "Artwork Status: One or more files are NOT PNG. This job likely needs an artwork fee / redrawing."
        );
      } else if (filesForSheets.length > 0) {
        lines.push(
          "Artwork Status: All uploaded files are PNG. (DPI not fully verified server-side.)"
        );
      }
      lines.push("");

      if (notes) {
        lines.push("Extra Notes:");
        lines.push(String(notes));
        lines.push("");
      }

      const orderId = `BG-${Date.now()}`;

      // ---------- Payload to Apps Script (BoltOrderBot / Google Workspace) ----------
      const payload = {
        orderId,
        customer: name || "",
        email: email || "",
        phone: phone || "",
        items: [
          {
            name: orderType || formSource || "Custom Order",
            color: garmentColor || "",
            size: "",
            quantity: totalQuantity || 1,
            price: 0,
            notes: lines.join("\n"),
          },
        ],
        files: filesForSheets,
      };

      try {
        const gsResponse = await fetch(
          "https://script.google.com/macros/s/AKfycbwkjXLG3GXwEkfhQrJiNVDV5jaatB5WR7rB_e34RES6_8bGmnpLy_Jh7TgwecaVD2yU/exec",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        let gsData: any = {};
        try {
          gsData = await gsResponse.json();
        } catch {
          // ignore JSON parse issues
        }

        if (!gsResponse.ok || !gsData.success) {
          console.error("BoltOrderBot Sheets / Drive error:", gsData);
        }
      } catch (sheetErr) {
        console.error("BoltOrderBot fetch error:", sheetErr);
      }

      // ---------- Send email notification via Workspace SMTP (Nodemailer) ----------
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `Bolt Gang Printing <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
          to:
            "timothy.shears@boltgangprinting.com, kimberley.mata@boltgangprinting.com",
          subject: `[${formSource}] ${orderType || "New Order"} (${orderId})`,
          text: lines.join("\n"),
          attachments: filesForSheets.map((file) => ({
            filename: file.filename,
            content: Buffer.from(file.contentBase64, "base64"),
            contentType: file.mimeType,
          })),
        });
      } catch (mailErr) {
        console.error("Error sending notification email:", mailErr);
      }

      // ---------- Cleanup temp files ----------
      fileArray.forEach((file) => {
        try {
          if (file.filepath) fs.unlinkSync(file.filepath);
        } catch {
          // ignore
        }
      });

      // always let frontend continue to thank-you page
      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error("Unexpected error in order handler:", error);
      return res.status(500).json({ error: "Failed to process order" });
    }
  });
}