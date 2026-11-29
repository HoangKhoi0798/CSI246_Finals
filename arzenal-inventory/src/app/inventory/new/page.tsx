import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAuth } from "@/app/lib/auth";
import { addProduct } from "@/app/lib/data";
import ProductFormClient, {
  type ProductFormState,
} from "@/app/ui/components/ClientProductForm";

export default async function NewProductPage() {
  await requireAuth();

  async function handleCreate(
    _prev: ProductFormState,
    formData: FormData,
  ): Promise<ProductFormState> {
    "use server";
    const name = String(formData.get("name") ?? "");
    const category = String(formData.get("category") ?? "");
    const price = parseFloat(String(formData.get("price") ?? ""));
    const stock = parseInt(String(formData.get("stock") ?? ""), 10);

    const res = await addProduct({ name, category, price, stock });
    if (res.error) {
      return { error: res.error };
    }

    revalidatePath("/inventory");
    revalidatePath("/dashboard");
    redirect("/inventory");
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Add New Product</h1>
      <ProductFormClient action={handleCreate} submitLabel="Save Product" />
    </div>
  );
}
