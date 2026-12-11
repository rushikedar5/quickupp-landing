import Lead from "./models/Lead";
import { sendLeadToCRM } from "./crm";

// Forward a lead to the CRM and record the result on the lead document.
export async function syncLeadToCRM(lead) {
  try {
    const result = await sendLeadToCRM(lead);
    if (result.skipped) return { skipped: true };
    await Lead.updateOne({ _id: lead._id }, { crm: { synced: true, syncedAt: new Date(), error: null } });
    return { synced: true };
  } catch (err) {
    await Lead.updateOne({ _id: lead._id }, { "crm.synced": false, "crm.error": err.message });
    console.error(`[crm] Lead ${lead._id} sync failed:`, err.message);
    return { synced: false, error: err.message };
  }
}

export function toCsv(leads) {
  const cols = ["createdAt", "fullName", "phone", "clinicType", "city", "interestedIn", "budget", "status", "gclid", "utm_source", "utm_campaign", "utm_term", "crmSynced"];
  const esc = (v) => {
    const s = v == null ? "" : String(v);
    // Quote every cell; neutralise spreadsheet formula injection (=, +, -, @, tab, carriage return)
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const rows = leads.map((l) =>
    [l.createdAt?.toISOString(), l.fullName, l.phone, l.clinicType, l.city, l.interestedIn, l.budget, l.status,
     l.attribution?.gclid, l.attribution?.utm_source, l.attribution?.utm_campaign, l.attribution?.utm_term, l.crm?.synced ? "yes" : "no"]
      .map(esc).join(",")
  );
  return [cols.join(","), ...rows].join("\n");
}
