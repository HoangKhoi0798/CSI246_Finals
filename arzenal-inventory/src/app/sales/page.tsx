import Link from "next/link";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/app/lib/auth";
import { getAllActiveProducts, getSales, processSale } from "@/app/lib/data";
import SalesCheckoutForm from "@/app/ui/components/CheckoutForm";
import Button from "@/app/ui/components/Button";

export default async function SalesPage() {
  await requireAuth();
  const [products, sales] = await Promise.all([
    getAllActiveProducts(),
    getSales(),
  ]);

  async function handleSale(cart: { productId: string; quantity: number }[]) {
    "use server";
    const res = await processSale(cart);
    if (res.error) return { error: res.error };

    revalidatePath("/sales");
    revalidatePath("/inventory");
    revalidatePath("/dashboard");
    return {};
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <h1 className="text-3xl font-bold">Data & Sales</h1>
      <Link href="/inventory">
        <Button type="button" variant="secondary">
          Return to Inventory
        </Button>
      </Link>
      <SalesCheckoutForm products={products} onProcessSale={handleSale} />

      <div className="rounded-lg border bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold">Recorded Sales</h2>
        {sales.length === 0 ? (
          <p className="text-sm text-gray-500">No sales recorded yet.</p>
        ) : (
          <ul className="divide-y text-sm">
            {sales.map((s) => (
              <li key={s.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">
                    {s.items
                      .map((i) => `${i.name} (x${i.quantity})`)
                      .join(", ")}
                  </p>
                </div>
                <span className="font-bold text-green-600">
                  ${s.total.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
