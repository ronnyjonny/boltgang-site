import { useState } from "react";
import { useCart } from "../../context/CartContext";
import Image from "next/image";
import Link from "next/link";

// Image paths for the Christmas Crew shirt
const productImages = [
  "/products/christmas-crew/christmas-crew-red-1.png",   // red mockup #1
  "/products/christmas-crew/christmas-crew-red-2.png",   // red mockup #2

  "/products/christmas-crew/christmas-crew-black-1.png", // black mockup #1
  "/products/christmas-crew/christmas-crew-black-2.png", // black mockup #2

  "/products/christmas-crew/christmas-crew-white-1.png", // white mockup #1
  "/products/christmas-crew/christmas-crew-white-2.png", // white mockup #2
];

const colorOptions = [
  {
    name: "White",
    value: "white",
    className: "bg-white border border-gray-300",
    imageIndex: 4,
  },
  {
    name: "Black",
    value: "black",
    className: "bg-black",
    imageIndex: 2,
  },
  {
    name: "Red",
    value: "red",
    className: "bg-red-500",
    imageIndex: 0,
  },
];

const sizeOptions = ["YS", "YM", "YL", "YXL", "S", "M", "L", "XL", "2XL", "3XL"];

export default function ChristmasCrewShirtPage() {
  const { addItem } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const [sizeQuantities, setSizeQuantities] = useState<Record<string, string>>(
    () => Object.fromEntries(sizeOptions.map((size) => [size, ""]))
  );

  const [notes, setNotes] = useState("");

  const price = 20;

  return (
    <main className="min-h-screen bg-white">
      {/* Top spacer so it breathes under the nav */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6 lg:px-8">
        {/* Back link */}
        <div className="mb-6 text-xs font-medium tracking-[0.15em] text-gray-400 uppercase">
          <Link href="/christmas" className="hover:text-black">
            CHRISTMAS DROP /
          </Link>{" "}
          <span className="text-black">CHRISTMAS CREW</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
          {/* LEFT: gallery */}
          <div className="flex flex-col gap-6 lg:flex-row-reverse lg:gap-8">
            {/* Main image */}
            <div className="relative aspect-[4/5] w-full max-w-xl overflow-hidden bg-[#f3f3f3] shadow-sm">
              <Image
                src={productImages[selectedImageIndex]}
                alt="Christmas Crew shirt"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 540px, 100vw"
                priority
              />
            </div>

            {/* Thumbnails */}
            <div className="flex flex-row gap-3 lg:flex-col">
              {productImages.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative aspect-[4/5] w-20 overflow-hidden border bg-[#f3f3f3] transition-all hover:border-black focus:outline-none focus:ring-2 focus:ring-black lg:w-24 ${
                    selectedImageIndex === idx
                      ? "border-black shadow-sm"
                      : "border-gray-200"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Christmas Crew shirt view ${idx + 1}`}
                    fill
                    className="object-contain"
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: product info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-black md:text-3xl">
                CHRISTMAS CREW
              </h1>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
                CHRISTMAS DROP 2025
              </p>
              <p className="mt-4 text-lg font-semibold tracking-wide text-black">
                ${price.toFixed(2)}
              </p>
            </div>

            {/* Color selector */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                COLOR
              </p>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => {
                  const isActive = selectedColor === color.value;
                  return (
                    <button
                      key={color.value}
                      type="button"
                     onClick={() => {
  setSelectedColor(color.value);
  setSelectedImageIndex(color.imageIndex);
}}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-transparent transition-all focus:outline-none focus:ring-2 focus:ring-black ${
                        isActive ? "ring-2 ring-black ring-offset-1" : ""
                      }`}
                      aria-label={color.name}
                    >
                      <span
                        className={`inline-block h-7 w-7 rounded-full ${color.className}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size & Quantity selector */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                Size & Qty
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sizeOptions.map((size) => (
                  <div
                    key={size}
                    className="flex items-center justify-between gap-3 border border-gray-200 rounded-full px-3 py-1.5"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-black">
                      {size}
                    </span>
                    <div className="inline-flex items-center border border-gray-300 rounded-full overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => {
                          setSizeQuantities((prev) => {
                            const current = prev[size] ?? "";
                            if (current === "") {
                              return { ...prev, [size]: "" };
                            }
                            const next = Number(current) - 1;
                            return {
                              ...prev,
                              [size]: next <= 0 ? "" : String(next),
                            };
                          });
                        }}
                        className="px-2 py-1 text-sm font-semibold text-black"
                      >
                        –
                      </button>

                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={sizeQuantities[size]}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const numericOnly = raw.replace(/\D/g, "");
                          setSizeQuantities((prev) => ({
                            ...prev,
                            [size]: numericOnly,
                          }));
                        }}
                        className="w-12 text-center text-sm font-semibold text-black outline-none border-l border-r border-gray-300 bg-white"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setSizeQuantities((prev) => {
                            const current = prev[size] ?? "";
                            const next =
                              current === ""
                                ? 1
                                : Math.max(1, Number(current) + 1);
                            return {
                              ...prev,
                              [size]: String(next),
                            };
                          });
                        }}
                        className="px-2 py-1 text-sm font-semibold text-black"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes / Family Name */}
<div className="space-y-3">
  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
    Notes / Family Name
  </p>
  <input
    type="text"
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="e.g. The Shears Family"
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
  />
</div>
            {/* Add to cart */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  if (!selectedColor) {
                    alert("Please select a color before adding to cart.");
                    return;
                  }

                  const sizesToOrder = Object.entries(sizeQuantities).filter(
                    ([, qty]) => qty.trim() !== "" && Number(qty) > 0
                  );

                  if (sizesToOrder.length === 0) {
                    alert("Please enter a quantity for at least one size.");
                    return;
                  }

                  sizesToOrder.forEach(([size, qty]) => {
                    const numericQty = Number(qty);
                    if (!Number.isFinite(numericQty) || numericQty <= 0) return;

                    addItem({
                      id: "christmas-crew",
                      name: "Christmas Crew",
                      price,
                      image: productImages[selectedImageIndex],
                      color: selectedColor,
                      size,
                      quantity: numericQty,
                      notes,
                    });
                  });

                  // reset quantities & notes after adding
                  setSizeQuantities(
                    Object.fromEntries(sizeOptions.map((size) => [size, ""]))
                  );
                  setNotes("");

                  alert("Added to cart!");
                }}
                className="flex w-full items-center justify-center border border-black bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-white hover:text-black"
              >
                Add to Cart
              </button>
              <p className="text-[11px] leading-relaxed text-gray-500">
                Online checkout coming soon. For now, you can still use the
                custom order form with this shirt name, size, color, and
                quantities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
