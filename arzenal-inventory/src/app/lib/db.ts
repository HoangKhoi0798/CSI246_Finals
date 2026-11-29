import { MongoClient, type Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var __mongoClientPromise: Promise<MongoClient> | undefined;
}

const dbName = process.env.MONGODB_DB_NAME || "inventory_app";

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "Please define MONGODB_URI in .env.local or Vercel Environment Variables.",
    );
  }

  if (!global.__mongoClientPromise) {
    global.__mongoClientPromise = new MongoClient(uri).connect();
  }

  return global.__mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}

export interface ProductDoc {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  archived: boolean;
  updatedAt: Date;
}

export interface SaleItemDoc {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface SaleDoc {
  _id: string;
  items: SaleItemDoc[];
  total: number;
  date: Date;
}
