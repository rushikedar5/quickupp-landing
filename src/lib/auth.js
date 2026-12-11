import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";

// Minimal admin auth: one password from the environment, and a signed, httpOnly
// session cookie. No user table needed for a single-team lead dashboard.

export const SESSION_COOKIE = "qu_admin";
const SESSION_HOURS = 8;

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("ADMIN_SESSION_SECRET must be set (32+ characters).");
  return s;
}

function sign(value) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  // Compare HMACs so the comparison is constant-time regardless of length
  return safeEqual(sign(input), sign(expected));
}

export function createSessionToken() {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = `admin.${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const signature = token.slice(i + 1);
  if (!safeEqual(signature, sign(payload))) return false;
  const expires = Number(payload.split(".")[1]);
  return Number.isFinite(expires) && Date.now() < expires;
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: SESSION_HOURS * 60 * 60,
};

export async function isAdmin() {
  const store = await cookies();
  // The session check reads the clock; keep it (and everything after it) at request time
  await io();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}
