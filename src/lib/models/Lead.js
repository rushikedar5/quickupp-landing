import mongoose from "mongoose";
import { BUDGETS, CLINIC_TYPES, INTERESTS, LEAD_STATUSES } from "../leadSchema";

const leadSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true },
    clinicType: { type: String, required: true, enum: CLINIC_TYPES },
    city: { type: String, required: true, trim: true, maxlength: 60 },
    interestedIn: { type: String, required: true, enum: INTERESTS },
    budget: { type: String, required: true, enum: BUDGETS },

    // Sales pipeline status, updated from the admin page
    status: { type: String, enum: LEAD_STATUSES, default: "new", index: true },

    // Where the lead came from: lets the team see which ad campaign produced it.
    // gclid is also what Google Ads needs for offline conversion imports later.
    attribution: {
      gclid: String,
      utm_source: String,
      utm_medium: String,
      utm_campaign: String,
      utm_term: String,
      utm_content: String,
      landingPage: String,
    },

    // CRM sync state: the lead is always saved here first, then forwarded.
    crm: {
      synced: { type: Boolean, default: false },
      syncedAt: Date,
      error: String,
    },

    meta: { ip: String, userAgent: String },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1 });

// Avoid "OverwriteModelError" during hot reload
export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);
