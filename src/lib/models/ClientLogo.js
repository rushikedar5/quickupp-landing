import mongoose from "mongoose";

// A client shown in the "Trusted by" logo strip on the landing page. Managed from /admin/clients.
// The logo file is stored here (logos are small), so no separate file storage is needed.
const clientLogoSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    logo: {
      data: { type: Buffer, required: true },
      contentType: { type: String, required: true },
    },
    order: { type: Number, default: 0, index: true },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.ClientLogo || mongoose.model("ClientLogo", clientLogoSchema);
