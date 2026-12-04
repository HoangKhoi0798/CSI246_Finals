import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAuth } from "@/app/lib/auth";
import {
  deleteProduct,
  getProductById,
  setProductArchived,
  updateProduct,
} from "@/app/lib/data";
import ProductFormClient, {
  type ProductFormState,
} from "@/app/ui/components/ClientProductForm";
import Button from "@/app/ui/components/Button";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAuth();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return (
      <div className="p-8 text-center text-red-600">Product not found.</div>
    );
  }

  async function handleUpdate(
    _prev: ProductFormState,
    formData: FormData,
  ): Promise<ProductFormState> {
    "use server";
    const name = String(formData.get("name") ?? "");
    const category = String(formData.get("category") ?? "");
    const price = parseFloat(String(formData.get("price") ?? ""));
    const stock = parseInt(String(formData.get("stock") ?? ""), 10);

    const res = await updateProduct(id, { name, category, price, stock });
    if (res.error) {
      return { error: res.error };
    }

    revalidatePath("/inventory");
    revalidatePath("/dashboard");
    redirect("/inventory");
  }

  async function handleArchive() {
    "use server";
    await setProductArchived(id, true);
    revalidatePath("/inventory");
    revalidatePath("/archive");
    revalidatePath("/dashboard");
    redirect("/archive");
  }

  async function handleDelete() {
    "use server";
    await deleteProduct(id);
    revalidatePath("/inventory");
    revalidatePath("/archive");
    revalidatePath("/dashboard");
    redirect("/inventory");
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 p-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Status: {product.name}</h1>
        <Link href="/inventory">
          <Button type="button" variant="secondary">
            Return to Inventory
          </Button>
        </Link>
      </div>

      <ProductFormClient
        action={handleUpdate}
        submitLabel="Update Product"
        defaults={{
          name: product.name,
          category: product.category,
          price: product.price,
          stock: product.stock,
        }}
      />

      <div className="flex gap-3">
        <form action={handleArchive} className="flex-1">
          <Button type="submit" variant="secondary" fullWidth>
            Archive Product
          </Button>
        </form>
        <form action={handleDelete} className="flex-1">
          <Button type="submit" variant="danger" fullWidth>
            Delete Product
          </Button>
        </form>
      </div>
    </div>
  );
}
