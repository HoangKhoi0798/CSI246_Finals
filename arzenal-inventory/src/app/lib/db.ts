import { MongoClient, type Db } from "mongodb";

declare global {
  var __mongoClientPromise: Promise<MongoClient> | undefined;
}

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || "inventory_app";

if (!uri) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

const clientPromise: Promise<MongoClient> =
  global.__mongoClientPromise ?? new MongoClient(uri).connect();

if (process.env.NODE_ENV !== "production") {
  global.__mongoClientPromise = clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(dbName);
}

export interface ProductDoc {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  archived: boolean;
  updatedAt: string;
}

export interface SaleDoc {
  _id: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  date: string;
}
