import { cacheLife, cacheTag } from "next/cache";
import * as site from "@/content/site";
import { sections, sectionByKey, validateSection } from "@/content/editable";
import { connectDB } from "./db";
import SiteContent from "./models/SiteContent";

export const CONTENT_TAG = "content";

// The defaults in content/site.js as one plain object (company, hero, faqs, …).
const defaults = () => ({ ...site });

// Applies saved sections over the defaults. A saved section that no longer validates
// (e.g. its fields changed in code since it was saved) is skipped, so the page never breaks.
function merge(docs) {
  let content = defaults();
  for (const doc of docs) {
    const section = sectionByKey[doc.key];
    if (!section) continue;
    const { data } = validateSection(section, doc.data, section.read(content));
    if (data) content = section.write(content, data);
  }
  return content;
}

// Landing page copy with the admin's edits applied. Cached and tagged; saving in
// /admin/content calls updateTag(CONTENT_TAG). Falls back to the defaults if the
// database can't be reached.
export async function getContent() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    await connectDB();
    const docs = await SiteContent.find({ key: { $in: sections.map((s) => s.key) } }).lean();
    return merge(docs);
  } catch {
    return defaults();
  }
}

// For the admin editor (uncached): a section's current values, its defaults, and when it was last saved.
export async function getSectionForEdit(key) {
  const section = sectionByKey[key];
  if (!section) return null;
  await connectDB();
  const docs = await SiteContent.find({ key: { $in: sections.map((s) => s.key) } }).lean();
  const content = merge(docs);
  const doc = docs.find((d) => d.key === key);
  return {
    values: section.read(content),
    defaults: section.read(defaults()),
    edited: Boolean(doc),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

// For the admin index: which sections have been edited, and when.
export async function getEditedSections() {
  await connectDB();
  const docs = await SiteContent.find().select("key updatedAt").lean();
  return Object.fromEntries(docs.map((d) => [d.key, new Date(d.updatedAt).toISOString()]));
}
