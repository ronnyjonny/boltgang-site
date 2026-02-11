// pages/index.tsx
import Link from "next/link";
import Image from "next/image";

const portfolioImages = [
  "/portfolio/htown.jpeg",
  "/portfolio/img_7199.jpeg",
  "/portfolio/salty-crew-alpha.png",
  "/portfolio/shirt-warzone.jpeg",
  "/portfolio/team-zap.jpeg",
  "/portfolio/usmike.jpeg",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="w-full bg-black text-xs md:text-sm text-white text-center py-2.5 md:py-3 px-4">
        <span className="font-semibold text-yellow-400 mr-1 text-sm md:text-base">Christmas Drop:</span>
        <span>
          Limited Christmas prints are live.{" "}
          <Link href="/christmas" className="underline underline-offset-2">
            View collection
          </Link>
        </span>
      </div>

      {/* HERO: PHOTO WITH OVERLAY + NAV */}
      <section className="relative bg-black text-white">
        <div className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden">
          {/* Background photo */}
          <Image
            src="/hero-bolt-hoodie1.png" // put your hoodie photo here
            alt="Bolt Gang Printing hoodie"
            fill
            className="object-cover object-center"
            priority
          />

          {/* NAV BAR */}
          <header className="relative z-10 w-full px-8 pt-4 md:pt-6 flex items-center justify-between">
            {/* Logo + name */}
            <div className="flex items-center gap-3">
              <div className="relative h-8 w-8 md:h-10 md:w-10">
                <Image
                  src="/bolt-logo-big.png"
                  alt="Bolt Gang Printing logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <p className="text-base md:text-lg font-bold tracking-wide">
                  Bolt Gang Printing
                </p>
                <p className="text-[11px] md:text-xs tracking-[0.18em] uppercase text-gray-200">
                  DTF • Embroidery • Custom Apparel
                </p>
              </div>
            </div>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-6 text-base font-medium">
              <Link href="/embroidery" className="hover:text-yellow-400 transition">
                Embroidery
              </Link>

              <Link href="/custom-print" className="hover:text-yellow-400 transition">
                 Print Shop
              </Link>

              <Link href="/dtf-order" className="hover:text-yellow-400 transition">
                DTF Printing
              </Link>

              <Link href="/christmas" className="hover:text-yellow-400 transition">
                Christmas
              </Link>

              <Link href="/about" className="hover:text-yellow-400 transition">
                About Us
              </Link>
            </nav>

            {/* Mobile order button */}
            <Link
              href="/order"
              className="ml-4 inline-flex items-center justify-center rounded-full bg-yellow-400 px-4 py-1.5 text-xs md:hidden font-bold tracking-wide text-black shadow-lg shadow-yellow-400/40 hover:bg-yellow-300 transition"
            >
              Order Now ⚡
            </Link>
          </header>
        </div>
      </section>

      {/* BENEFIT STRIP (like Free Shipping, Veteran Owned) */}
      <section className="bg-black text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6 md:py-7">
          <div className="grid gap-6 md:grid-cols-3 text-center text-sm md:text-base">
            <div className="flex flex-col items-center justify-center">
              <p className="font-semibold uppercase tracking-[0.18em] text-lg md:text-xl text-white">
                Free Shipping $75+
              </p>
              <p className="mt-1 text-sm md:text-base text-white/80">US orders over $75</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="font-semibold uppercase tracking-[0.18em] text-lg md:text-xl text-white">
                Fast Turnaround
              </p>
              <p className="mt-1 text-sm md:text-base text-white/80">
                Mockup + print once you approve
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="font-semibold uppercase tracking-[0.18em] text-lg md:text-xl text-white">
                Veteran Owned
              </p>
              <p className="mt-1 text-sm md:text-base text-white/80">Proudly served</p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO MARQUEE */}
      <section className="portfolio-marquee">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
          <p className="text-3xl md:text-4xl font-bold tracking-[0.18em] uppercase text-yellow-400 mb-3">
            Clients&apos; Merch
          </p>

          <div className="overflow-hidden">
            <div className="portfolio-track">
              {portfolioImages.concat(portfolioImages).map((src, index) => (
                <div className="portfolio-item" key={index}>
                  <Image
                    src={src}
                    alt="Bolt Gang Printing portfolio piece"
                    width={320}
                    height={220}
                    className="portfolio-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] text-white mt-12">
        <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
          {/* Brand + socials */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-10 w-10">
                <Image
                  src="/bolt-logo-big.png"
                  alt="Bolt Gang Printing logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold">Bolt Gang Printing</p>
                <p className="text-xs tracking-[0.18em] uppercase text-white/80">
                  DTF • Embroidery • Custom Apparel
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-white/80 max-w-md">
              Custom gang sheets, team uniforms, spirit wear, and merch for
              brands, printers, and small businesses. You bring the idea, we
              press it.
            </p>

            <div className="mt-4">
              <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-white/70 mb-2">
                Follow us
              </p>
              <div className="flex items-center gap-4 text-sm">
                {/* replace these hrefs with your real links */}
                <Link
                  href="https://www.instagram.com/boltgangprinting/"
                  className="hover:text-yellow-400 transition"
                >
                  Instagram
                </Link>
                <Link
                  href="https://www.facebook.com/profile.php?id=61583431254201"
                  className="hover:text-yellow-400 transition"
                >
                  Facebook
                </Link>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-white/70 mb-2">
              Contact us
            </p>
            <div className="space-y-1 text-sm md:text-base text-white/80">
              <p>
                Email:{" "}
                <a
                  href="mailto:timothy.shears@boltgangprinting.com"
                  className="hover:text-yellow-400 transition"
                >
                  timothy.shears@boltgangprinting.com
                </a>
              </p>

              <p>
                Email:{" "}
                <a
                  href="mailto:kimberley.mata@boltgangprinting.com"
                  className="hover:text-yellow-400 transition"
                >
                  kimberley.mata@boltgangprinting.com
                </a>
              </p>

              <p>Location: San Antonio, TX</p>
              <p>DM us on Instagram or use the order form for custom quotes.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-[11px] text-white/60">
          © {new Date().getFullYear()} Bolt Gang Printing. All rights reserved.
        </div>
      </footer>
    </main>
  );
}