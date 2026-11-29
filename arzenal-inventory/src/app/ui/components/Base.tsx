"use client";

export function InventoryTableBase() {
  return (
    <div className="space-y-3 rounded-lg border bg-white p-6 shadow">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="h-10 w-full animate-pulse rounded bg-gray-100"
        />
      ))}
    </div>
  );
}
