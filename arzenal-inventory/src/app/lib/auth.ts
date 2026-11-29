import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "inv_session";

export async function getSessionUser(): Promise<string | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    return typeof parsed.user === "string" ? parsed.user : null;
  } catch {
    return raw;
  }
}

export async function requireAuth(): Promise<string> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}
