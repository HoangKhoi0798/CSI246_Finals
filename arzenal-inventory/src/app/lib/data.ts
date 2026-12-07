import { ObjectId } from "mongodb";
import { getDb, type ProductDoc, type SaleDoc } from "./db";
import { validateProductInput, validateStockDeduction } from "./validation";

//#region Database Item Types
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  archived: boolean;
  updatedAt: string;
};

export type SaleItem = {
  productId: string;
  name: string;
  quantity: number;
  price: number;
};

export type Sale = {
  id: string;
  items: SaleItem[];
  total: number;
  date: string;
};
//#endregion

// Seeders
const SEED_PRODUCTS: ProductDoc[] = [
  {
    _id: "1",
    name: "Paramail",
    category: "Personnel Trooper",
    price: 1000000,
    stock: 100,
    archived: false,
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    _id: "2",
    name: "Booster Module",
    category: "Parts",
    price: 25000,
    stock: 33,
    archived: false,
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    _id: "3",
    name: "Secondary Cockpit",
    category: "Frames",
    price: 350000,
    stock: 50,
    archived: false,
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
];

//#region Formatting Values

function formatDate(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

function mapProduct(doc: ProductDoc): Product {
  return {
    id: doc._id,
    name: doc.name,
    category: doc.category,
    price: doc.price,
    stock: doc.stock,
    archived: Boolean(doc.archived),
    updatedAt: formatDate(doc.updatedAt),
  };
}

function mapSale(doc: SaleDoc): Sale {
  return {
    id: doc._id,
    items: doc.items ?? [],
    total: Number(doc.total ?? 0),
    date: formatDate(doc.date),
  };
}

async function ensureSeeded() {
  const db = await getDb();
  const col = db.collection<ProductDoc>("products");
  const count = await col.countDocuments();
  if (count === 0) {
    await col.insertMany(SEED_PRODUCTS);
  }
}
//#endregion

//#region Products Functions
export async function getProducts(options?: {
  includeArchived?: boolean;
  query?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}): Promise<{
  products: Product[];
  total: number;
  totalPages: number;
  categories: string[];
}> {
  await ensureSeeded();
  const db = await getDb();
  const col = db.collection<ProductDoc>("products");

  const includeArchived = options?.includeArchived ?? false;
  const query = options?.query?.trim().toLowerCase() ?? "";
  const category = options?.category?.trim() ?? "ALL";
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.max(1, options?.pageSize ?? 6);

  const allDocs = await col
    .find({ archived: includeArchived })
    .sort({ updatedAt: -1 })
    .toArray();

  const categories = Array.from(new Set(allDocs.map((d) => d.category))).sort();

  const filtered = allDocs.filter((doc) => {
    const matchesCategory = category === "ALL" || doc.category === category;
    const matchesQuery =
      !query ||
      doc.name.toLowerCase().includes(query) ||
      doc.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize).map(mapProduct);

  return { products: paged, total, totalPages, categories };
}

export async function getAllActiveProducts(): Promise<Product[]> {
  await ensureSeeded();
  const db = await getDb();
  const docs = await db
    .collection<ProductDoc>("products")
    .find({ archived: false })
    .toArray();
  return docs.map(mapProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  await ensureSeeded();
  const db = await getDb();
  const doc = await db.collection<ProductDoc>("products").findOne({ _id: id });
  return doc ? mapProduct(doc) : null;
}

export async function addProduct(data: {
  name: string;
  category: string;
  price: number;
  stock: number;
}): Promise<{ error?: string }> {
  const err = validateProductInput(data);
  if (err) return { error: err };

  const db = await getDb();
  const doc: ProductDoc = {
    _id: new ObjectId().toString(),
    name: data.name.trim(),
    category: data.category.trim(),
    price: data.price,
    stock: data.stock,
    archived: false,
    updatedAt: new Date(),
  };

  await db.collection<ProductDoc>("products").insertOne(doc);
  return {};
}

export async function updateProduct(
  id: string,
  data: { name: string; category: string; price: number; stock: number },
): Promise<{ error?: string }> {
  const err = validateProductInput(data);
  if (err) return { error: err };

  const db = await getDb();
  const res = await db.collection<ProductDoc>("products").updateOne(
    { _id: id },
    {
      $set: {
        name: data.name.trim(),
        category: data.category.trim(),
        price: data.price,
        stock: data.stock,
        updatedAt: new Date(),
      },
    },
  );

  if (res.matchedCount === 0) {
    return { error: "Product not found." };
  }
  return {};
}

export async function setProductArchived(
  id: string,
  archived: boolean,
): Promise<void> {
  await ensureSeeded();
  const db = await getDb();
  await db
    .collection<ProductDoc>("products")
    .updateOne({ _id: id }, { $set: { archived, updatedAt: new Date() } });
}

export async function deleteProduct(id: string): Promise<void> {
  const db = await getDb();
  await db.collection<ProductDoc>("products").deleteOne({ _id: id });
}
//#endregion

//#region Sales Functions

export async function getSales(): Promise<Sale[]> {
  const db = await getDb();
  const docs = await db
    .collection<SaleDoc>("sales")
    .find({})
    .sort({ date: -1 })
    .toArray();
  return docs.map(mapSale);
}

export async function processSale(
  cart: { productId: string; quantity: number }[],
): Promise<{ sale?: Sale; error?: string }> {
  if (!cart.length) {
    return { error: "Select at least one item to record a sale." };
  }

  const db = await getDb();
  const productsCol = db.collection<ProductDoc>("products");
  const salesCol = db.collection<SaleDoc>("sales");

  const saleItems: SaleItem[] = [];
  let total = 0;

  for (const item of cart) {
    const product = await productsCol.findOne({
      _id: item.productId,
      archived: false,
    });
    if (!product) {
      return { error: "Certain selected products could not be found." };
    }
    const deductionError = validateStockDeduction(product.stock, item.quantity);
    if (deductionError) {
      return { error: `${product.name}: ${deductionError}` };
    }

    saleItems.push({
      productId: product._id,
      name: product.name,
      quantity: item.quantity,
      price: Number(product.price),
    });
    total += Number(product.price) * item.quantity;
  }

  for (const sold of saleItems) {
    await productsCol.updateOne(
      { _id: sold.productId },
      {
        $inc: { stock: -sold.quantity },
        $set: { updatedAt: new Date() },
      },
    );
  }

  const newSale: SaleDoc = {
    _id: new ObjectId().toString(),
    items: saleItems,
    total: Number(total.toFixed(2)),
    date: new Date(),
  };
  await salesCol.insertOne(newSale);

  return { sale: mapSale(newSale) };
}

//#endregion
