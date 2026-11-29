"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import Input from "./Input";

export default function InventoryFilterBar({
  initialQuery,
  initialCategory,
  categories,
}: {
  initialQuery: string;
  initialCategory: string;
  categories: string[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [isPending, startTransition] = useTransition();

  function applyFilter(nextQuery: string, nextCategory: string) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("query", nextQuery.trim());
    if (nextCategory && nextCategory !== "ALL")
      params.set("category", nextCategory);
    params.set("page", "1");

    startTransition(() => {
      router.push(`/inventory?${params.toString()}`);
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        applyFilter(query, category);
      }}
      className="flex flex-wrap items-end gap-3 rounded-lg border bg-white p-4 shadow-sm"
    >
      <div className="min-w-[220px] flex-1">
        <Input
          name="query"
          label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products or categories..."
        />
      </div>

      <div className="min-w-[180px]">
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => {
            const val = e.target.value;
            setCategory(val);
            applyFilter(query, val);
          }}
          className="w-full rounded-md border p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="ALL">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Filtering..." : "Apply"}
      </Button>
    </form>
  );
}
