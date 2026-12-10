import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "./db";
import ClientLogo from "./models/ClientLogo";
import { clients as content } from "@/content/site";

export const CLIENTS_TAG = "clients";

export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
export const LOGO_MAX_BYTES = 512 * 1024;

export const logoUrl = (c) => `/api/clients/${c._id}/logo?v=${new Date(c.updatedAt).getTime()}`;

// Clients for the landing page strip. Cached and tagged; every admin change calls updateTag(CLIENTS_TAG).
// If the database can't be reached (or was never set up) the starter list in content/site.js is shown,
// so the page never breaks. Once clients exist in the database, only those are shown.
export async function getPublicClients() {
  "use cache";
  cacheTag(CLIENTS_TAG);
  cacheLife("hours");
  try {
    await connectDB();
    const total = await ClientLogo.estimatedDocumentCount();
    if (total === 0) return { source: "starter", items: content.logos };
    const rows = await ClientLogo.find({ visible: true }).select("name order updatedAt").sort({ order: 1, createdAt: 1 }).lean();
    return { source: "db", items: rows.map((c) => ({ name: c.name, src: logoUrl(c) })) };
  } catch {
    return { source: "starter", items: content.logos };
  }
}

// Checks an uploaded logo file. Returns an error message, or null when it's fine.
export async function checkLogoFile(file, { required }) {
  if (!file || typeof file === "string" || file.size === 0) return required ? "Choose a logo file." : null;
  if (!LOGO_TYPES.includes(file.type)) return "Logo must be PNG, JPG, WebP or SVG.";
  if (file.size > LOGO_MAX_BYTES) return "Logo must be under 512 KB.";
  if (file.type === "image/svg+xml") {
    const text = await file.text();
    if (/<script|on\w+\s*=|javascript:/i.test(text)) return "This SVG contains scripts. Export a plain SVG or a PNG.";
  }
  return null;
}
