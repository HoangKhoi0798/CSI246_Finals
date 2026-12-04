import Link from "next/link";
import { requireAuth } from "@/app/lib/auth";
import { getAllActiveProducts } from "@/app/lib/data";

export default async function DashboardPage() {
  await requireAuth(); //All server-side pages will need authentication like this
  //#region Loop through data
  const products = await getAllActiveProducts();

  const lowStockItems = products.filter((p) => p.stock < 50);
  const totalWorth = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  //#endregion
  return (
    //#region Inventory and Sales Pages links

    <div className="mx-auto max-w-6xl space-y-8 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="space-x-4">
          <Link href="/inventory" className="text-blue-600 hover:underline">
            Inventory
          </Link>
          <Link href="/sales" className="text-blue-600 hover:underline">
            Sales
          </Link>
        </div>
      </div>
      //#endregion
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border bg-white p-6 shadow">
          <h2 className="text-sm font-medium text-gray-500">
            Total Types of Products
          </h2>
          <p className="mt-2 text-3xl font-bold">{products.length}</p>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow">
          <h2 className="text-sm font-medium text-gray-500">Total Worth</h2>
          <p className="mt-2 text-3xl font-bold text-green-600">
            ${totalWorth.toFixed(2)}
          </p>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow">
          <h2 className="text-sm font-medium text-gray-500">
            Attention Needed
          </h2>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {lowStockItems.length}
          </p>
        </div>
      </div>
      <div className="rounded-lg border bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold text-red-600">
          Required Import (&lt; 50 units)
        </h2>
        {lowStockItems.length === 0 ? ( //If nothing is below the requirement
          <p className="text-gray-500">Amounts up to requirements.</p>
        ) : (
          <ul className="divide-y">
            {lowStockItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-3"
              >
                <span>
                  {item.name} ({item.category})
                </span>
                <span className="font-bold text-red-600">
                  {item.stock} left
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
