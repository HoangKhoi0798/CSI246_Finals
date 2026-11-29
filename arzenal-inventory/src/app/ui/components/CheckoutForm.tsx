"use client";

import { useState, useTransition } from "react";
import Button from "./Button";
import type { Product } from "@/app/lib/data";

export default function SalesCheckoutForm({
  products,
  onProcessSale,
}: {
  products: Product[];
  onProcessSale: (
    cart: { productId: string; quantity: number }[],
  ) => Promise<{ error?: string }>;
}) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    const cart = Object.entries(quantities)
      .filter(([, qty]) => qty > 0)
      .map(([productId, quantity]) => ({ productId, quantity }));

    startTransition(async () => {
      const res = await onProcessSale(cart);
      if (res.error) {
        setMessage({ type: "error", text: res.error });
      } else {
        setQuantities({});
        setMessage({
          type: "success",
          text: "Sale recorded and stock updated.",
        });
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border bg-white p-6 shadow"
    >
      <h2 className="text-lg font-semibold">Record Sale & Deduct Stock</h2>

      {message && (
        <div
          role="alert"
          className={`rounded-md border p-3 text-sm ${
            message.type === "error"
              ? "border-red-300 bg-red-50 text-red-700"
              : "border-green-300 bg-green-50 text-green-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="divide-y">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-xs text-gray-500">
                ${p.price.toFixed(2)} • {p.stock} available
              </p>
            </div>
            <input
              type="number"
              min={0}
              max={p.stock}
              value={quantities[p.id] ?? 0}
              onChange={(e) =>
                setQuantities((prev) => ({
                  ...prev,
                  [p.id]: Number(e.target.value),
                }))
              }
              className="w-24 rounded-md border p-2 text-sm"
            />
          </div>
        ))}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Processing..." : "Complete Sale"}
      </Button>
    </form>
  );
}
