import { Suspense } from "react";
import Link from "next/link";
import { requireAuth } from "@/app/lib/auth";
import { getProducts } from "@/app/lib/data";
import InventoryFilterBar from "@/app/ui/components/Filter";
import { InventoryTableBase } from "@/app/ui/components/Base";

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; category?: string; page?: string }>;
}) {
  await requireAuth();

  const params = await searchParams;
  const query = params.query || "";
  const category = params.category || "ALL";
  const page = Math.max(1, Number(params.page) || 1);
  //^ information for the search bar
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products Inventory</h1>
        <div className="space-x-4">
          <Link href="/dashboard" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
          <Link
            href="/inventory/new"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Add Product
          </Link>
        </div>
      </div>
      <Suspense
        key={`${query}-${category}-${page}`}
        fallback={<InventoryTableBase />}
      >
        <InventoryContent query={query} category={category} page={page} />
      </Suspense>
    </div>
  );
}

async function InventoryContent({
  query,
  category,
  page,
}: {
  query: string;
  category: string;
  page: number;
}) {
  const { products, total, totalPages, categories } = await getProducts({
    query,
    category,
    page,
    pageSize: 8,
  });

  return (
    <div className="space-y-4">
      <InventoryFilterBar
        initialQuery={query}
        initialCategory={category}
        categories={categories}
      />

      <div className="overflow-hidden rounded-lg border bg-white shadow">
        <table className="w-full border-collapse text-left">
          <thead className="border-b bg-gray-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="p-4 font-medium">{product.name}</td>
                <td className="p-4 text-gray-600">{product.category}</td>
                <td className="p-4">${product.price.toFixed(2)}</td>
                <td
                  className={`p-4 font-bold ${
                    product.stock < 50 ? "text-red-600" : "text-gray-800"
                  }`}
                >
                  {product.stock}
                </td>
                <td className="p-4">
                  <Link
                    href={`/inventory/${product.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Configure Product
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          Page {page} of {totalPages} ({total} items)
        </span>
        <div className="flex gap-2">
          <Link
            href={`/inventory?query=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}&page=${Math.max(1, page - 1)}`}
            className="rounded border bg-white px-3 py-1.5 hover:bg-gray-50"
          >
            Previous
          </Link>
          <Link
            href={`/inventory?query=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}&page=${Math.min(totalPages, page + 1)}`}
            className="rounded border bg-white px-3 py-1.5 hover:bg-gray-50"
          >
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}
