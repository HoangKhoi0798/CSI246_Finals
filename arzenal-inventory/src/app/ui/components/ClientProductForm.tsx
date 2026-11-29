"use client";

import { useActionState } from "react";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Text";

export type ProductFormState = {
  error?: string;
};

export default function ProductFormClient({
  action,
  submitLabel,
  defaults,
}: {
  action: (
    prev: ProductFormState,
    formData: FormData,
  ) => Promise<ProductFormState>;
  submitLabel: string;
  defaults?: {
    name: string;
    category: string;
    price: number;
    stock: number;
    notes?: string;
  };
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-lg border bg-white p-6 shadow"
    >
      {state.error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <Input
        label="Product Name"
        name="name"
        type="text"
        defaultValue={defaults?.name ?? ""}
        placeholder="e.g., Booster Module"
      />

      <Input
        label="Category"
        name="category"
        type="text"
        defaultValue={defaults?.category ?? ""}
        placeholder="e.g., Parts"
      />

      <Input
        label="Price ($)"
        name="price"
        type="number"
        step="0.01"
        min="0"
        defaultValue={defaults?.price ?? 0}
      />

      <Input
        label="Stock Quantity"
        name="stock"
        type="number"
        min="0"
        defaultValue={defaults?.stock ?? 0}
      />

      <Textarea
        label="Deployment / Spec Notes (Optional)"
        name="notes"
        defaultValue={defaults?.notes ?? ""}
        rows={2}
      />

      <Button type="submit" fullWidth disabled={isPending}>
        {isPending ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
