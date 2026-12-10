// Forwards a saved lead to the company's CRM.
//
// Built as a generic webhook so it works with any CRM: Zoho (via Zoho Flow), HubSpot,
// LeadSquared, Salesforce, or an automation tool like Zapier / Make.
// To connect a CRM, set CRM_WEBHOOK_URL (and CRM_API_KEY if it needs one) in .env.local.
// No code changes are needed.

export function isCrmConfigured() {
  return Boolean(process.env.CRM_WEBHOOK_URL);
}

export async function sendLeadToCRM(lead) {
  if (!isCrmConfigured()) return { skipped: true };

  const headers = { "Content-Type": "application/json" };
  if (process.env.CRM_API_KEY) headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;

  const res = await fetch(process.env.CRM_WEBHOOK_URL, {
    method: "POST",
    headers,
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      leadId: String(lead._id),
      name: lead.fullName,
      phone: lead.phone,
      clinicType: lead.clinicType,
      city: lead.city,
      interestedIn: lead.interestedIn,
      monthlyBudget: lead.budget,
      source: "Healthcare landing page",
      gclid: lead.attribution?.gclid ?? null,
      utmSource: lead.attribution?.utm_source ?? null,
      utmCampaign: lead.attribution?.utm_campaign ?? null,
      utmTerm: lead.attribution?.utm_term ?? null,
      createdAt: lead.createdAt,
    }),
  });

  if (!res.ok) throw new Error(`CRM responded with HTTP ${res.status}`);
  return { skipped: false };
}
