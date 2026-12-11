import { after } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { leadSchema, attributionSchema, LEAD_STATUSES } from "@/lib/leadSchema";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import { syncLeadToCRM, toCsv } from "@/lib/leadService";
import { isAdmin } from "@/lib/auth";

// POST /api/leads: public endpoint the lead form submits to.
export async function POST(request) {
  // 1. Rate limit: max 5 submissions per IP every 10 minutes
  const ip = getClientIp(request);
  const limited = rateLimit(`lead:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limited.ok) {
    return Response.json(
      { success: false, message: "Too many requests. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } }
    );
  }

  // 2. Parse the body
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request body." }, { status: 400 });
  }

  // 3. Honeypot: a hidden field only bots fill in. Pretend success so they don't adapt.
  if (body?.website) {
    return Response.json({ success: true }, { status: 201 });
  }

  // 4. Validate with the same schema the form uses
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { success: false, message: "Please check the highlighted fields.", errors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 }
    );
  }
  const attribution = attributionSchema.safeParse(body.attribution ?? {});

  // 5. Save to MongoDB first, so a lead is never lost even if the CRM is down
  let lead;
  try {
    await connectDB();
    const { website, ...data } = parsed.data;
    lead = await Lead.create({
      ...data,
      attribution: attribution.success ? attribution.data : {},
      meta: { ip, userAgent: request.headers.get("user-agent")?.slice(0, 300) },
    });
  } catch (err) {
    console.error("[leads] Failed to save lead:", err.message);
    return Response.json(
      { success: false, message: "We couldn't submit your request right now. Please call us or try again shortly." },
      { status: 500 }
    );
  }

  // 6. Forward to the CRM after the response is sent, so the user isn't kept waiting
  after(() => syncLeadToCRM(lead));

  return Response.json({ success: true, leadId: String(lead._id) }, { status: 201 });
}

// GET /api/leads: admin only. ?format=csv downloads a spreadsheet; ?status= filters.
export async function GET(request) {
  if (!(await isAdmin())) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  // Only the known statuses reach the query; anything else means "all"
  const filter = LEAD_STATUSES.includes(status) ? { status } : {};

  await connectDB();
  const leads = await Lead.find(filter).sort({ createdAt: -1 }).limit(5000).lean();

  if (searchParams.get("format") === "csv") {
    const date = new Date().toISOString().slice(0, 10);
    return new Response(toCsv(leads), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="quickupp-leads-${date}.csv"`,
      },
    });
  }
  return Response.json({ success: true, count: leads.length, leads });
}
