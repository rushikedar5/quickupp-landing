import mongoose from "mongoose";

// Edited copy for one landing page section (see content/editable.js). One document per section;
// a section without a document shows the defaults from content/site.js.
const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true, minimize: false }
);

export default mongoose.models.SiteContent || mongoose.model("SiteContent", siteContentSchema);
