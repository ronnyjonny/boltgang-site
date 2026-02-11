// pages/christmas.tsx
import Link from "next/link";
import Image from "next/image";

const christmasShirts = [
  {
    id: 1,
    slug: "christmas-crew",
    name: "Christmas Crew",
    price: 20,
    coverImage: "/products/christmas-crew/christmas-crew-red-1.png",
    mockupImage: "/products/christmas-crew/christmas-crew-red-2.png",
  },
  {
    id: 2,
    slug: "merry-christ-mas",
    name: "Merry CHRIST Mas",
    price: 20,
    coverImage: "/products/merry-christ-mas/merry-christ-mas-white-1.png",
    mockupImage: "/products/merry-christ-mas/merry-christ-mas-white-2.png",
  },
  {
    id: 3,
    slug: "christmas-tree",
    name: "Christmas Tree",
    price: 20,
    coverImage: "/products/christmas-tree/christmas-tree-white-1.png",
    mockupImage: "/products/christmas-tree/christmas-tree-white-2.png",
  },
  {
    id: 4,
    slug: "family",
    name: "Family",
    price: 20,
    coverImage: "/products/family/family-red-1.png",
    mockupImage: "/products/family/family-red-2.png",
  },
  {
    id: 5,
    slug: "cross",
    name: "Cross",
    price: 20,
    coverImage: "/products/cross/cross-black-1.png",
    mockupImage: "/products/cross/cross-black-2.png",
  },
  {
    id: 6,
    slug: "we-are-family",
    name: "We are Family",
    price: 20,
    coverImage: "/products/we-are-family/we-are-family-green-1.png",
    mockupImage: "/products/we-are-family/we-are-family-green-2.png",
  },
];

export default function ChristmasPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* TOP ANNOUNCEMENT BAR (same vibe as home) */}
      <div className="w-full bg-black text-xs md:text-sm text-white text-center py-2.5 md:py-3 px-4">
        <span className="font-semibold text-yellow-400 mr-1 text-sm md:text-base">
          Christmas Drop:
        </span>
        <span>Limited Christmas prints • Every shirt just $20</span>
      </div>

      {/* SIMPLE HEADER / NAV */}
      <header className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <Image
                src="/bolt-logo-big.png"
                alt="Bolt Gang Printing logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-base md:text-lg font-bold tracking-wide">
                Bolt Gang Printing
              </p>
              <p className="text-[11px] md:text-xs tracking-[0.22em] uppercase text-gray-500">
                Christmas Drop
              </p>
            </div>
          </Link>

          <Link
            href="/order"
            className="inline-flex items-center rounded-full bg-black px-4 py-2 text-xs md:text-sm font-semibold text-white tracking-wide hover:bg-yellow-400 hover:text-black transition"
          >
            Order Form ⚡
          </Link>
        </div>
      </header>

      {/* CHRISTMAS GRID */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">
            Christmas Shirts
          </h1>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {christmasShirts.map((shirt) => (
              <Link
                key={shirt.id}
                href={`/christmas/${shirt.slug}`}
                className="group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer">
                  {/* IMAGE with hover swap */}
                  <div className="relative w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                    {/* Default image */}
                    <Image
                      src={shirt.coverImage}
                      alt={shirt.name}
                      fill
                      className="object-cover transition-all duration-300 group-hover:opacity-0 group-hover:scale-105"
                    />
                    {/* Hover image */}
                    <Image
                      src={shirt.mockupImage}
                      alt={shirt.name}
                      fill
                      className="object-cover absolute inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105"
                    />
                  </div>

                  {/* TEXT (Etsy-style: title + price only) */}
                  <div className="p-3">
                    <p className="text-sm md:text-base font-medium text-gray-900 line-clamp-2">
                      {shirt.name}
                    </p>
                    <p className="mt-1 text-base md:text-lg font-semibold text-black">
                      ${shirt.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}