"use server";

import { updateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import SiteContent from "@/lib/models/SiteContent";
import * as site from "@/content/site";
import { sectionByKey, validateSection } from "@/content/editable";

const signedOut = { ok: false, message: "Your session has ended. Sign in again." };

// Saves one section. `values` comes from the editor as plain data; it is validated against the
// section's fields here, so nothing outside the editable fields can be written.
export async function saveSection(key, values) {
  if (!(await isAdmin())) return signedOut;
  const section = sectionByKey[key];
  if (!section) return { ok: false, message: "Unknown section." };
  const { data, errors } = validateSection(section, values, section.read({ ...site }));
  if (errors) return { ok: false, message: "Some fields need a look.", errors };
  await connectDB();
  await SiteContent.updateOne({ key }, { $set: { data } }, { upsert: true });
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Saved. The website shows the new text now.", savedAt: new Date().toISOString() };
}

// Drops the saved copy for a section, so the website goes back to the original text.
export async function resetSection(key) {
  if (!(await isAdmin())) return signedOut;
  if (!sectionByKey[key]) return { ok: false, message: "Unknown section." };
  await connectDB();
  await SiteContent.deleteOne({ key });
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Back to the original text." };
}
