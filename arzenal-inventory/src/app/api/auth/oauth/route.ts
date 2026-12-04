import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const provider = request.nextUrl.searchParams.get("provider") || "github";
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;

  if (provider !== "github") {
    throw new Error(`Unsupported OAuth provider: ${provider}`);
  }

  if (!clientId) {
    throw new Error("Missing OAUTH_GITHUB_CLIENT_ID environment variable");
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${appUrl}/api/auth/callback`,
    scope: "read:user user:email",
  });

  return NextResponse.redirect(
    `https://github.com/login/oauth/authorize?${params.toString()}`,
  );
}
