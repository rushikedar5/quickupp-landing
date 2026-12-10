import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { LEAD_STATUSES } from "@/lib/leadSchema";
import { isAdmin } from "@/lib/auth";
import { syncLeadToCRM } from "@/lib/leadService";

const updateSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  resyncCrm: z.boolean().optional(),
});

// PATCH /api/leads/:id: admin only. Update pipeline status or retry the CRM sync.
export async function PATCH(request, { params }) {
  if (!(await isAdmin())) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ success: false, message: "Lead not found." }, { status: 404 });
  }

  const parsed = updateSchema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) {
    return Response.json({ success: false, message: "Invalid update." }, { status: 422 });
  }

  await connectDB();
  const lead = await Lead.findById(id);
  if (!lead) return Response.json({ success: false, message: "Lead not found." }, { status: 404 });

  if (parsed.data.status) {
    lead.status = parsed.data.status;
    await lead.save();
  }
  let crm;
  if (parsed.data.resyncCrm) crm = await syncLeadToCRM(lead);

  return Response.json({ success: true, status: lead.status, crm });
}
