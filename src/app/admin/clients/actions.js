"use server";

import mongoose from "mongoose";
import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import ClientLogo from "@/lib/models/ClientLogo";
import { CLIENTS_TAG, checkLogoFile, LOGO_TYPES } from "@/lib/clients";
import { clients as content } from "@/content/site";

// Every change to the client list: checks the admin session, writes to the database,
// then expires the cached landing page strip so the change is live on the next visit.

const signedOut = { ok: false, message: "Your session has ended. Sign in again." };

async function guard() {
  if (!(await isAdmin())) return false;
  await connectDB();
  return true;
}

function cleanName(v) {
  const name = String(v ?? "").trim().replace(/\s+/g, " ");
  if (!name) return { error: "Enter the client’s name." };
  if (name.length > 80) return { error: "Keep the name under 80 characters." };
  return { name };
}

async function toLogo(file) {
  return { data: Buffer.from(await file.arrayBuffer()), contentType: file.type };
}

const validId = (id) => mongoose.isValidObjectId(id);

export async function addClient(_prev, formData) {
  if (!(await guard())) return signedOut;
  const { name, error } = cleanName(formData.get("name"));
  if (error) return { ok: false, message: error };
  const file = formData.get("logo");
  const fileError = await checkLogoFile(file, { required: true });
  if (fileError) return { ok: false, message: fileError };

  const last = await ClientLogo.findOne().sort({ order: -1 }).select("order").lean();
  await ClientLogo.create({ name, logo: await toLogo(file), order: (last?.order ?? 0) + 1 });
  updateTag(CLIENTS_TAG);
  return { ok: true, message: `${name} added.` };
}

export async function updateClient(id, _prev, formData) {
  if (!(await guard())) return signedOut;
  if (!validId(id)) return { ok: false, message: "Client not found." };
  const { name, error } = cleanName(formData.get("name"));
  if (error) return { ok: false, message: error };
  const file = formData.get("logo");
  const fileError = await checkLogoFile(file, { required: false });
  if (fileError) return { ok: false, message: fileError };

  const update = { name };
  if (file && typeof file !== "string" && file.size > 0) update.logo = await toLogo(file);
  const res = await ClientLogo.updateOne({ _id: id }, update);
  if (!res.matchedCount) return { ok: false, message: "Client not found." };
  updateTag(CLIENTS_TAG);
  return { ok: true, message: "Saved." };
}

export async function setClientVisible(id, visible) {
  if (!(await guard())) return signedOut;
  if (!validId(id)) return { ok: false, message: "Client not found." };
  await ClientLogo.updateOne({ _id: id }, { visible: Boolean(visible) });
  updateTag(CLIENTS_TAG);
  return { ok: true };
}

export async function moveClient(id, direction) {
  if (!(await guard())) return signedOut;
  if (!validId(id)) return { ok: false, message: "Client not found." };
  // Re-number everything first so orders are always 1..n, then swap with the neighbour
  const all = await ClientLogo.find().sort({ order: 1, createdAt: 1 }).select("_id").lean();
  const i = all.findIndex((c) => String(c._id) === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= all.length) return { ok: true };
  [all[i], all[j]] = [all[j], all[i]];
  await ClientLogo.bulkWrite(all.map((c, n) => ({ updateOne: { filter: { _id: c._id }, update: { order: n + 1 } } })));
  updateTag(CLIENTS_TAG);
  return { ok: true };
}

export async function deleteClient(id) {
  if (!(await guard())) return signedOut;
  if (!validId(id)) return { ok: false, message: "Client not found." };
  await ClientLogo.deleteOne({ _id: id });
  updateTag(CLIENTS_TAG);
  return { ok: true };
}

// One-off: copies the starter logos from content/site.js into the database so they can be edited.
export async function importStarterClients() {
  if (!(await guard())) return signedOut;
  if ((await ClientLogo.estimatedDocumentCount()) > 0) return { ok: false, message: "Clients already exist." };
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  let order = 0;
  for (const c of content.logos) {
    const res = await fetch(new URL(c.src, origin));
    const type = res.headers.get("content-type")?.split(";")[0];
    if (!res.ok || !LOGO_TYPES.includes(type)) continue;
    await ClientLogo.create({ name: c.name, logo: { data: Buffer.from(await res.arrayBuffer()), contentType: type }, order: ++order });
  }
  updateTag(CLIENTS_TAG);
  return { ok: true, message: `Imported ${order} starter clients.` };
}
