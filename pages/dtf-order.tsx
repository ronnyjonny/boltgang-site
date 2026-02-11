// pages/dtf-order.tsx
import { useState, FormEvent } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

type DtfFormState = "idle" | "submitting" | "success" | "error";

export default function DtfOrderPage() {
  const [status, setStatus] = useState<DtfFormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/dtf-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <Head>
        <title>Bolt Gang Printing – DTF Order</title>
      </Head>

      <main className="min-h-screen bg-black text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                DTF Gang Sheet & Print Order
              </h1>
              <p className="text-sm text-gray-300">
                Use this form to order DTF gang sheets or single prints. We&apos;ll review,
                confirm pricing, and send a mockup if needed.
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
            onSubmit={handleSubmit}
            className="space-y-8 bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 md:p-8"
          >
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

            {/* ORDER TYPE */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Order Type</h2>
              <div className="flex flex-col md:flex-row gap-4 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="orderType"
                    value="gang-sheet"
                    required
                    className="accent-yellow-400"
                  />
                  <span>Gang Sheet Print</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="orderType"
                    value="single-placement"
                    className="accent-yellow-400"
                  />
                  <span>Single Placement Print</span>
                </label>

                {/** Reprint option will be added later in an account/reorder flow */}
                {/**
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="orderType"
                    value="reprint"
                    className="accent-yellow-400"
                  />
                  <span>Reprint of Previous Order</span>
                </label>
                */}
              </div>
            </section>

            {/* ARTWORK & SHEET DETAILS */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Artwork & Sheet Details</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm mb-1">
                    Artwork / Project Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    name="artworkName"
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Sheet Size<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="sheetSize"
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  >
                    <option value="22x24">22&quot; x 24&quot;</option>
                    <option value="22x36">22&quot; x 36&quot;</option>
                    <option value="22x48">22&quot; x 48&quot;</option>
                    <option value="22x60">22&quot; x 60&quot;</option>
                    <option value="22x120">22&quot; x 120&quot;</option>
                    <option value="custom">Custom Size</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">
                      Custom Width (inches)
                    </label>
                    <input
                      name="customWidth"
                      className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">
                      Custom Height (inches)
                    </label>
                    <input
                      name="customHeight"
                      className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Quantity of Sheets<span className="text-red-500">*</span>
                  </label>
                  <input
                    name="sheetQuantity"
                    type="number"
                    min={1}
                    defaultValue={1}
                    required
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Estimated Total Shirt Count (optional)
                  </label>
                  <input
                    name="estimatedShirtCount"
                    type="number"
                    min={0}
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </section>


            {/* PRINT OPTIONS */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Print Options</h2>
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="font-medium mb-2">Film Type</p>
                  <div className="space-y-2">
                    {[
                      "Standard",
                      "Premium Hot Peel",
                      "Blockout for Poly",
                      "Glitter White",
                      "Neon",
                    ].map((label) => (
                      <label key={label} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="filmType"
                          value={label}
                          className="accent-yellow-400"
                          defaultChecked={label === "Standard"}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-medium mb-2">Color / Underbase</p>
                  <div className="space-y-2">
                    {[
                      "Full color with white underbase",
                      "Spot color (limited colors)",
                      "No white ink (for light garments only)",
                    ].map((label) => (
                      <label key={label} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="colorMode"
                          value={label}
                          className="accent-yellow-400"
                          defaultChecked={
                            label === "Full color with white underbase"
                          }
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* FINISHING */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Finishing</h2>
              <div className="space-y-2 text-sm">
                {[
                  "Leave as full gang sheet (no cutting)",
                  "Rough cut around designs",
                  "Individual cuts (best for customers / resellers)",
                ].map((label) => (
                  <label key={label} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="finishing"
                      value={label}
                      className="accent-yellow-400"
                      defaultChecked={
                        label === "Leave as full gang sheet (no cutting)"
                      }
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </section>



            {/* FILE INFO (for now) */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Artwork File</h2>
              <p className="text-xs text-gray-400 mb-2">
                Paste links to your artwork files (Google Drive, Dropbox, WeTransfer, etc.).
                You can include multiple files if your gang sheet has different designs.
              </p>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs mb-1">Artwork File 1</label>
                  <input
                    name="fileInfo1"
                    placeholder="e.g., https://drive.google.com/file-1"
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Artwork File 2 (optional)</label>
                  <input
                    name="fileInfo2"
                    placeholder="e.g., https://drive.google.com/file-2"
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Artwork File 3 (optional)</label>
                  <input
                    name="fileInfo3"
                    placeholder="e.g., https://drive.google.com/file-3"
                    className="w-full bg-black/60 border border-zinc-700 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* STATUS + SUBMIT */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-yellow-400 text-black font-semibold text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "submitting"
                  ? "Sending DTF Order..."
                  : "Submit DTF Order Request"}
              </button>

              {status === "success" && (
                <p className="text-sm text-emerald-400">
                  DTF order request sent! You&apos;ll receive a confirmation email shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  {errorMessage ?? "Something went wrong."}
                </p>
              )}
            </div>
          </form>
        </div>
      </main>
    </>
  );
}