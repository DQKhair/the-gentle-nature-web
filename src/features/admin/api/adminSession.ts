import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_LOGIN_PATH } from "../adminPaths";

/*
 * The admin's API token lives in an HttpOnly cookie on the storefront's domain, so browser scripts never see it.
 * Every admin page and Server Action reads it here; the API checks it again on every call.
 */
const TOKEN_COOKIE = "admin_token";

export async function getAdminToken(): Promise<string | undefined> {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

/** The token, or a redirect to the sign-in page when there is none. */
export async function requireAdminToken(): Promise<string> {
  const token = await getAdminToken();
  if (!token) redirect(ADMIN_LOGIN_PATH);
  return token;
}

export async function saveAdminToken(token: string, expiresInSeconds: number) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: expiresInSeconds,
  });
}

export async function clearAdminToken() {
  (await cookies()).delete({ name: TOKEN_COOKIE, path: "/admin" });
}
