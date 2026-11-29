import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center p-6">
      <div className="max-w-xl space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Inventory System
        </h1>
        <p className="text-lg text-gray-600">
          Server-first Next.js App Router inventory, stock tracking, and sales
          system backed by MongoDB.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/dashboard"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow transition hover:bg-blue-700"
          >
            Enter Dashboard
          </Link>
          <Link
            href="/inventory"
            className="rounded-lg bg-gray-200 px-6 py-3 font-medium text-gray-800 transition hover:bg-gray-300"
          >
            View Inventory
          </Link>
        </div>
      </div>
    </main>
  );
}
