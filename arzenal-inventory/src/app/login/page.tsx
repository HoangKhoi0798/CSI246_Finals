import Link from "next/link";
import Button from "@/app/ui/components/Button";
import { Card, CardContent } from "@/app/ui/components/Card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md">
        <CardContent className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Operator Sign In
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Authenticate via OAuth to access protected inventory, sales, and
              archive routes.
            </p>
          </div>

          <Link href="/api/auth/oauth?provider=github" className="block">
            <Button fullWidth variant="primary">
              Continue with GitHub OAuth
            </Button>
          </Link>

          <div className="text-center">
            <Link href="/" className="text-sm text-blue-600 hover:underline">
              Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
