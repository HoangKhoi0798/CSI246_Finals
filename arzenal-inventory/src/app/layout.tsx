import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { getSessionUser } from "@/app/lib/auth";
import Button from "@/app/ui/components/Button";
import "./globals.css";

//#region Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
//#endregion

export const metadata: Metadata = {
  title: "Inventory System",
  description: "Inventory Management System",
};

//#region Check Login Status
async function AuthNavAction() {
  const user = await getSessionUser();

  async function handleLogout() {
    "use server";
    const cookieStore = await cookies();
    cookieStore.delete("inv_session");
    redirect("/login");
  }

  if (user) {
    return (
      <form action={handleLogout}>
        <Button type="submit" variant="secondary" className="px-3 py-1 text-xs">
          Logout
        </Button>
      </form>
    );
  }

  return (
    <Link href="/login" className="text-blue-600 hover:underline">
      Login
    </Link>
  );
}
//#endregion

//#region Pages Layout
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
            <div className="flex flex-wrap items-center gap-4 text-sm">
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
              <Link href="/ui" className="hover:text-blue-600">
                UI Demo
              </Link>
              <Suspense
                fallback={
                  <Link href="/login" className="text-blue-600 hover:underline">
                    Login
                  </Link>
                }
              >
                <AuthNavAction />
              </Suspense>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
//#endregion
