import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import ClientLogo from "@/lib/models/ClientLogo";

// GET /api/clients/:id/logo: the stored logo image.
// URLs carry ?v=<updatedAt>, so a new upload gets a new URL and the old one can be cached for a year.
export async function GET(_request, { params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return new Response("Not found", { status: 404 });
  await connectDB();
  const c = await ClientLogo.findById(id).select("logo").lean();
  if (!c?.logo?.data) return new Response("Not found", { status: 404 });

  // .lean() returns the BSON Binary wrapper; its .buffer is the exact bytes (a Node Buffer's .buffer is a shared pool)
  const d = c.logo.data;
  const bytes = Buffer.isBuffer(d) ? d : Buffer.from(d.buffer);

  return new Response(bytes, {
    headers: {
      "Content-Type": c.logo.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      // An SVG opened directly must not be able to run anything on this site
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox",
    },
  });
}
