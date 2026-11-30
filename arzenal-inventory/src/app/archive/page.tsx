import { revalidatePath } from "next/cache";
import { requireAuth } from "@/app/lib/auth";
import { getProducts, setProductArchived } from "@/app/lib/data";
import Button from "@/app/ui/components/Button";

export const dynamic = "force-dynamic";

export default async function ArchivePage() {
  await requireAuth();
  const { products } = await getProducts({
    includeArchived: true,
    pageSize: 50,
  });

  async function handleRestore(id: string) {
    "use server";
    await setProductArchived(id, false);
    revalidatePath("/archive");
    revalidatePath("/inventory");
    revalidatePath("/dashboard");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">Archive Entries</h1>
      {products.length === 0 ? (
        <p className="rounded-lg border bg-white p-6 text-gray-500">
          No archived products.
        </p>
      ) : (
        <div className="divide-y rounded-lg border bg-white shadow">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">
                  {item.category} • Stock: {item.stock} • $
                  {item.price.toFixed(2)}
                </p>
              </div>
              <form action={handleRestore.bind(null, item.id)}>
                <Button type="submit" variant="secondary">
                  Restore
                </Button>
              </form>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
