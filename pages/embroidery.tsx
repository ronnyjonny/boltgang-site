// pages/embroidery.tsx
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

type FileStatus = "none" | "has-stitch" | "needs-digitizing";

export default function DigitizingQuotePage() {
  const [fileStatus, setFileStatus] = useState<FileStatus>("none");

  const hasStitch = fileStatus === "has-stitch";
  const needsDigitizing = fileStatus === "needs-digitizing";

  return (
    <>
      <Head>
        <title>Bolt Gang Printing – Embroidery & Digitizing Quote Request</title>
      </Head>

      <main className="min-h-screen bg-black text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* HEADER + HOME LOGO */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Custom Embroidery &amp; Digitizing Request
              </h1>
              <p className="text-sm text-gray-300">
                Fill this out to request digitizing and embroidery for hats, polos,
                jackets, and more. You’ll receive an email confirmation with all the
                details.
              </p>
            </div>

            <Link href="/" aria-label="Back to home">
              <Image
                src="/bolt-logo-big.png"
                alt="Bolt Gang Printing"
                width={90}
                height={90}
                className="cursor-pointer hover:opacity-80 transition"
              />
            </Link>
          </div>

          <form
            method="POST"
            action="/api/embroidery"
            encType="multipart/form-data"
            className="space-y-8 bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 md:p-8"
          >
            {/* helps you know which form it came from in the sheet/email */}
            <input type="hidden" name="formType" value="embroidery" />

            {/* CONTACT INFO */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1">
                    Company Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    name="companyName"
                    required
                    defaultValue="Bolt Gang Printing"
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Contact Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    name="contactName"
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Phone Number<span className="text-red-500">*</span>
                  </label>
                  <input
                    name="phone"
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    E-mail<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* STITCH FILE STATUS */}
            <section>
              <h2 className="text-xl font-semibold mb-2">Stitch File or Digitizing?</h2>
              <p className="text-xs text-gray-400 mb-3">
                Let us know if you already have an embroidery stitch file (like .dst, .emb,
                .exp) or if you only have artwork that needs to be digitized. Digitizing is
                typically $25–$40 depending on size and stitch count. We&apos;ll confirm
                pricing in your quote.
              </p>
              <div className="flex flex-col md:flex-row gap-4 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="fileStatus"
                    value="has-stitch"
                    checked={hasStitch}
                    onChange={() => setFileStatus("has-stitch")}
                    className="accent-yellow-400"
                    required
                  />
                  <span>I already have a stitch file (.dst, .emb, .exp, etc.)</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="fileStatus"
                    value="needs-digitizing"
                    checked={needsDigitizing}
                    onChange={() => setFileStatus("needs-digitizing")}
                    className="accent-yellow-400"
                  />
                  <span>I only have artwork and need digitizing</span>
                </label>
              </div>
            </section>

            {/* ============================
                PATH 1: HAS STITCH FILE
                ============================ */}
            {hasStitch && (
              <>
                {/* REQUESTED TURNAROUND */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Requested Turnaround</h2>
                  <p className="text-xs text-gray-400 mb-2">
                    Turnaround cost is additional and added to your digitizing fee.
                  </p>
                </section>

                {/* DESIGN DETAILS */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Design Details</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm mb-1">
                        Design Name<span className="text-red-500">*</span>
                      </label>
                      <input
                        name="designName"
                        required
                        className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        Design Size<span className="text-red-500">*</span>
                      </label>
                      <select
                        name="designSizeOption"
                        required
                        className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                      >
                        <option value="allow-us-to-choose">
                          Allow us to choose size that best fits design/placement
                        </option>
                        <option value="specific-size">Specific size</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-1">
                          Specific Width (inches)
                        </label>
                        <input
                          name="widthInches"
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1">
                          Specific Height (inches)
                        </label>
                        <input
                          name="heightInches"
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* GARMENT DETAILS */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Garment Details</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm font-medium mb-2">Garment Type(s)</p>
                      <div className="space-y-1 text-sm">
                        {["Hat", "Polo Shirt", "Jacket", "Beanie", "Apron", "Other"].map(
                          (label) => (
                            <label key={label} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                name="garmentTypes"
                                value={label.toLowerCase().replace(" ", "-")}
                                className="accent-yellow-400"
                              />
                              <span>{label}</span>
                            </label>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Design Placement(s)</p>
                      <div className="space-y-1 text-sm">
                        {[
                          "Hat Front Center",
                          "Hat Front Panel",
                          "Hat Side",
                          "Hat Back",
                          "Left Chest",
                          "Right Chest",
                          "Jacket Back",
                          "Sleeve",
                        ].map((label) => (
                          <label key={label} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              name="placements"
                              value={label.toLowerCase().replace(/ /g, "-")}
                              className="accent-yellow-400"
                            />
                            <span>{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm mb-1">Garment Material</label>
                        <input
                          name="garmentMaterial"
                          placeholder="Cotton, poly, twill, etc."
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1">Garment Color</label>
                        <input
                          name="garmentColor"
                          placeholder="e.g., white polo, black hat"
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* SPECIALTY ELEMENTS */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Specialty Elements</h2>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    {[
                      "None (standard embroidery)",
                      "3D Puff – Standard",
                      "3D Puff – Complex / overlays / multiple layers",
                      "Applique – precut material",
                      "Patches – in-hoop material cut",
                      "Patch – tack-down stitch needed",
                      "Felt cut (file needed)",
                      "Faux Chenille Stitches",
                      "Other",
                    ].map((label) => (
                      <label key={label} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="specialtyElements"
                          value={label}
                          className="accent-yellow-400"
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </section>

                {/* SPECIAL NOTES */}
                {/* FILE INFO */}
             <section>
               <h2 className="text-xl font-semibold mb-4">
                 Artwork / Stitch Files
               </h2>
               <p className="text-xs text-gray-400 mb-2">
                 Upload your stitch file(s) (.dst, .emb, .exp, etc.) and/or paste a link.
                 You can attach multiple files if needed.
               </p>

               <div className="space-y-3">
                 <div>
                    <label className="block text-sm mb-1">Upload files</label>
                    <input
                      type="file"
                      name="files"
                      multiple
                      className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-400 file:text-black hover:file:bg-yellow-300"
                    />
                  </div>

                   <div>
                     <label className="block text-sm mb-1">
                       File / Link (optional)
                     </label>
                     <input
                       name="fileInfo"
                       placeholder="e.g., team-logo.dst (or paste a Dropbox / Google Drive link)"
                       className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                     />
                   </div>
                  </div>
                </section>
              </>
            )}

            {/* ============================
                PATH 2: NEEDS DIGITIZING
                ============================ */}
            {needsDigitizing && (
              <>
                {/* REQUESTED TURNAROUND */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Requested Turnaround</h2>
                  <p className="text-xs text-gray-400 mb-2">
                    Turnaround cost is additional and added to your digitizing fee.
                  </p>
                  <div className="flex flex-col md:flex-row gap-4 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="turnaround"
                        value="standard"
                        defaultChecked
                        className="accent-yellow-400"
                      />
                      <span>Standard: $0.00 / 3–5 Business Days</span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="turnaround"
                        value="priority"
                        className="accent-yellow-400"
                      />
                      <span>Priority: $35.00 / 1–2 Business Days</span>
                    </label>
                  </div>
                </section>

                {/* DESIGN DETAILS */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Design Details</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm mb-1">
                        Design Name<span className="text-red-500">*</span>
                      </label>
                      <input
                        name="designName"
                        required
                        className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">
                        Design Size<span className="text-red-500">*</span>
                      </label>
                      <select
                        name="designSizeOption"
                        required
                        className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                      >
                        <option value="allow-us-to-choose">
                          Allow us to choose size that best fits design/placement
                        </option>
                        <option value="specific-size">Specific size</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-1">
                          Specific Width (inches)
                        </label>
                        <input
                          name="widthInches"
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1">
                          Specific Height (inches)
                        </label>
                        <input
                          name="heightInches"
                          className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* SPECIAL NOTES */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">Special Notes</h2>
                  <textarea
                    name="specialNotes"
                    rows={6}
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                    placeholder="Tell us what this design is for, where it will be placed, and any preferences we should know before digitizing."
                  />
                </section>

                {/* FILE INFO */}
                <section>
                  <h2 className="text-xl font-semibold mb-4">
                    Artwork File Name (for Digitizing)
                  </h2>
                  <p className="text-xs text-gray-400 mb-2">
                    Type the filename or paste a link to your 300 DPI PNG (preferred) or other
                    high-resolution artwork. We&apos;ll follow up with an upload link if needed.
                  </p>
                  <input
                    name="fileInfo"
                    placeholder="e.g., team-logo-300dpi.png (or paste a Dropbox / Google Drive link)"
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </section>
              </>
            )}
            {fileStatus !== "none" && (
              <div className="pt-6 border-t border-zinc-800 mt-4 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center px-6 py-2 rounded-full bg-yellow-400 text-black font-semibold text-sm tracking-wide hover:bg-yellow-300 transition"
                >
                  Submit Request
                </button>
              </div>
            )}
          </form>
        </div>
      </main>
    </>
  );
}