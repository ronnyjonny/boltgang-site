import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://script.google.com/a/macros/boltgangprinting.com/s/AKfycbwkjXLG3GXwEkfhQrJiNVDV5jaatB5WR7rB_e34RES6_8bGmnpLy_Jh7TgwecaVD2yU/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderId: `BG-${Date.now()}`,
            items,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        console.error("Sheets error (cart):", data);
        alert("There was a problem saving your order. Please try again.");
        setLoading(false);
        return;
      }

      alert(`Order saved! Order ID: ${data.orderId}`);
      clearCart();
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Network error talking to Google Sheets.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 md:px-6 lg:px-8">
        <div className="mb-6 text-xs font-medium tracking-[0.15em] text-gray-400 uppercase">
          <Link href="/" className="hover:text-black">
            HOME /
          </Link>{" "}
          <span className="text-black">CART</span>
        </div>

        <h1 className="mb-6 text-2xl font-extrabold tracking-tight text-black md:text-3xl">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-8 text-center text-sm text-gray-600">
            <p>Your cart is empty.</p>
            <p className="mt-2">
              <Link href="/christmas" className="font-semibold underline">
                Continue shopping
              </Link>
            </p>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            {/* Cart items */}
            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={`${item.id}-${index}-${item.size}-${item.color}-${item.notes ?? ""}`}
                  className="flex gap-4 rounded-lg border border-gray-200 p-4"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded bg-[#f3f3f3]">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-400">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-500 uppercase tracking-[0.16em]">
                        {item.color} / {item.size}
                      </p>
                      <p className="mt-1 text-sm">${item.price.toFixed(2)}</p>
                      {item.notes && (
                        <p className="mt-1 text-xs text-gray-500">
                          Notes: {item.notes}
                        </p>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                      <span>Qty: {item.quantity}</span>
                      <span className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="space-y-4 rounded-lg border border-gray-200 p-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em]">
                Order Summary
              </h2>
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-gray-500">
                This is a pre-checkout order capture. Once we receive your
                order, we&apos;ll review details, confirm totals, and follow up
                with payment options.
              </p>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={loading || items.length === 0}
                className="mt-2 flex w-full items-center justify-center border border-black bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-60"
              >
                {loading ? "Saving Order..." : "Checkout with Stripe"}
              </button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}