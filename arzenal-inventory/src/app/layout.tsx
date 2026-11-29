import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inventory System",
  description: "Next.js App Router + MongoDB Inventory Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-gray-50 text-gray-900">
        <nav className="border-b bg-white px-6 py-3">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <Link href="/" className="font-bold text-gray-900">
              Inventory System
            </Link>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/dashboard" className="hover:text-blue-600">
                Dashboard
              </Link>
              <Link href="/inventory" className="hover:text-blue-600">
                Inventory
              </Link>
              <Link href="/sales" className="hover:text-blue-600">
                Sales
              </Link>
              <Link href="/archive" className="hover:text-blue-600">
                Archive
              </Link>
              <Link href="/ui-components" className="hover:text-blue-600">
                UI Components
              </Link>
              <Link href="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
