import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function CustomPrintOrderPage() {
  return (
    <>
      <Head>
        <title>Custom Print Order – Bolt Gang Printing</title>
      </Head>

      <main className="min-h-screen bg-black text-white py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Custom Print Order
              </h1>
              <Link href="/" aria-label="Back to home">
                <Image
                  src="/bolt-strike.png" // ensure this file exists in /public
                  alt="Bolt Gang Printing"
                  width={90}
                  height={90}
                  className="cursor-pointer hover:opacity-80 transition"
                />
              </Link>
            </div>
            <p className="mt-2 text-sm text-gray-300 max-w-2xl">
              Fill this form out to order custom shirts, hoodies, hats, and more.
              You&apos;ll receive an email confirmation with all the details and a
              mockup to approve before we print.
            </p>
          </header>

          <form
            method="POST"
            action="/api/custom-print"
            encType="multipart/form-data"
            className="space-y-8"
          >
            <input type="hidden" name="formType" value="custom-print" />
            {/* CONTACT INFO */}
            <section className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Contact Info
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Company Name*
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Contact Name*
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Phone Number*
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    E-mail*
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>
            </section>

            {/* GARMENT DETAILS + SIZES/QTY */}
            <section className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Garment Details
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {/* Garment Types */}
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Garment Type(s)
                  </p>
                  <div className="space-y-1 text-xs text-gray-200">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="tshirt" className="accent-yellow-400" />
                      <span>T-Shirt</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="hoodie" className="accent-yellow-400" />
                      <span>Hoodie</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="crewneck" className="accent-yellow-400" />
                      <span>Crewneck</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="hat" className="accent-yellow-400" />
                      <span>Hat</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="polo" className="accent-yellow-400" />
                      <span>Polo Shirt</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="jacket" className="accent-yellow-400" />
                      <span>Jacket</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="garmentTypes" value="other" className="accent-yellow-400" />
                      <span>Other</span>
                    </label>
                  </div>
                </div>

                {/* Sizes & Quantities */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Sizes &amp; Quantities*
                  </label>
                  <textarea
                    name="sizesQuantities"
                    rows={5}
                    className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="e.g. S – 6, M – 12, L – 8, XL – 4"
                  />
                </div>

                {/* Material / Colors */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Garment Material
                    </label>
                    <input
                      type="text"
                      name="garmentMaterial"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      placeholder="e.g. 100% cotton, poly blend, performance poly"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Garment Colors (list main colors)
                    </label>
                    <input
                      type="text"
                      name="garmentColors"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      placeholder="e.g. black tees, sand hoodies, white hats"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* REQUESTED TURNAROUND */}
            <section className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Requested Turnaround
              </h2>
              <div className="space-y-2 text-xs text-gray-200">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="turnaround"
                    value="standard"
                    defaultChecked
                    className="accent-yellow-400"
                  />
                  <span>
                    Standard: $0.00 / 3–5 business days
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="turnaround"
                    value="priority"
                    className="accent-yellow-400"
                  />
                  <span>Priority: $35.00 / Next business day</span>
                </label>
              </div>
            </section>


            {/* FILE UPLOAD */}
            <section className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 space-y-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Artwork Uploads
              </h2>

              <p className="text-xs text-gray-300">
                Upload only 300 DPI PNG files. For each artwork, choose the placement and
                either let us size it or give a specific width/height in inches.
              </p>

              {/* ARTWORK SLOT 1 */}
              <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:items-start">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Artwork File 1*
                  </label>
                  <input
                    type="file"
                    name="files"
                    accept=".png"
                    className="block w-full text-sm text-gray-200 file:mr-4 file:rounded-md file:border-0 file:bg-yellow-400 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-black hover:file:bg-yellow-300"
                  />
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Placement*
                    </label>
                    <select
                      name="artworkPlacement1"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="">Select placement</option>
                      <option value="left-chest">Left Chest</option>
                      <option value="right-chest">Right Chest</option>
                      <option value="full-front">Full Front</option>
                      <option value="full-back">Full Back</option>
                      <option value="left-sleeve">Left Sleeve</option>
                      <option value="right-sleeve">Right Sleeve</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Design Size
                    </label>
                    <select
                      name="artworkSize1"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="best-fit">
                        Allow us to choose size that best fits design/placement
                      </option>
                      <option value="custom">Use specific width/height</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Width (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkWidth1"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Height (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkHeight1"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ARTWORK SLOT 2 */}
              <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:items-start">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Artwork File 2 (optional)
                  </label>
                  <input
                    type="file"
                    name="files"
                    accept=".png"
                    className="block w-full text-sm text-gray-200 file:mr-4 file:rounded-md file:border-0 file:bg-yellow-400 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-black hover:file:bg-yellow-300"
                  />
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Placement
                    </label>
                    <select
                      name="artworkPlacement2"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="">Select placement</option>
                      <option value="left-chest">Left Chest</option>
                      <option value="right-chest">Right Chest</option>
                      <option value="full-front">Full Front</option>
                      <option value="full-back">Full Back</option>
                      <option value="left-sleeve">Left Sleeve</option>
                      <option value="right-sleeve">Right Sleeve</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Design Size
                    </label>
                    <select
                      name="artworkSize2"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="best-fit">
                        Allow us to choose size that best fits design/placement
                      </option>
                      <option value="custom">Use specific width/height</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Width (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkWidth2"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Height (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkHeight2"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ARTWORK SLOT 3 */}
              <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:items-start">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                    Artwork File 3 (optional)
                  </label>
                  <input
                    type="file"
                    name="files"
                    accept=".png"
                    className="block w-full text-sm text-gray-200 file:mr-4 file:rounded-md file:border-0 file:bg-yellow-400 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-black hover:file:bg-yellow-300"
                  />
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Placement
                    </label>
                    <select
                      name="artworkPlacement3"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="">Select placement</option>
                      <option value="left-chest">Left Chest</option>
                      <option value="right-chest">Right Chest</option>
                      <option value="full-front">Full Front</option>
                      <option value="full-back">Full Back</option>
                      <option value="left-sleeve">Left Sleeve</option>
                      <option value="right-sleeve">Right Sleeve</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                      Design Size
                    </label>
                    <select
                      name="artworkSize3"
                      className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="best-fit">
                        Allow us to choose size that best fits design/placement
                      </option>
                      <option value="custom">Use specific width/height</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Width (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkWidth3"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs uppercase tracking-[0.16em] text-gray-400">
                        Height (inches)
                      </label>
                      <input
                        type="text"
                        name="artworkHeight3"
                        className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SPECIAL NOTES */}
            <section className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                Special Notes
              </h2>
              <textarea
                name="specialNotes"
                rows={5}
                className="w-full rounded-md bg-black/60 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Placement details, print notes, PMS colors, anything we should know."
              />
            </section>

            {/* SUBMIT */}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-yellow-400 text-black font-semibold text-sm tracking-wide hover:bg-yellow-300 transition"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}