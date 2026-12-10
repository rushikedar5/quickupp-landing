import { cookies } from "next/headers";
import { checkPassword, createSessionToken, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { rateLimit, getClientIp } from "@/lib/rateLimit";

// POST /api/admin/session: log in
export async function POST(request) {
  const limited = rateLimit(`login:${getClientIp(request)}`, { limit: 10, windowMs: 15 * 60 * 1000 });
  if (!limited.ok) {
    return Response.json({ success: false, message: "Too many attempts. Try again later." }, { status: 429 });
  }
  const { password } = await request.json().catch(() => ({}));
  if (!checkPassword(password)) {
    return Response.json({ success: false, message: "Incorrect password." }, { status: 401 });
  }
  (await cookies()).set(SESSION_COOKIE, createSessionToken(), sessionCookieOptions);
  return Response.json({ success: true });
}

// DELETE /api/admin/session: log out
export async function DELETE() {
  (await cookies()).delete(SESSION_COOKIE);
  return Response.json({ success: true });
}
