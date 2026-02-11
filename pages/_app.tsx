import type { AppProps } from "next/app";
import { CartProvider, useCart } from "../context/CartContext";
import Link from "next/link";
import "../styles/globals.css";

function FloatingCartButton() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (itemCount === 0) return null; // don’t show if empty

  return (
    <Link
      href="/cart"
      className="fixed top-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-black shadow-lg hover:bg-black hover:text-yellow-400 transition"
    >
      <span>🛒 Cart</span>
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-[11px] font-bold text-yellow-400">
        {itemCount}
      </span>
    </Link>
  );
}

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <>
        <Component {...pageProps} />
        <FloatingCartButton />
      </>
    </CartProvider>
  );
}