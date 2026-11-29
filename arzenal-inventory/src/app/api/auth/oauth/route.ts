import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  const provider = request.nextUrl.searchParams.get("provider") || "github";
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;

  if (provider === "github" && clientId) {
    const redirectUri = `${appUrl}/api/auth/callback`;
    const authUrl = new URL("https://github.com/login/oauth/authorize");
    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("scope", "read:user user:email");
    return NextResponse.redirect(authUrl.toString());
  }

  // Fallback OAuth sandbox sign-in when OAuth client keys aren't configured yet
  const token = Buffer.from(
    JSON.stringify({ user: "Quartermaster (OAuth)", provider }),
  ).toString("base64url");
  const cookieStore = await cookies();
  cookieStore.set("inv_session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.redirect(`${appUrl}/dashboard`);
}
