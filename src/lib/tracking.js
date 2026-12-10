// Client-side helpers for Google Ads attribution and conversion tracking.

const AD_PARAMS = ["gclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const STORAGE_KEY = "qu_attribution";

// Called once when the visitor lands. Ad clicks arrive as ?gclid=...&utm_campaign=...
// We keep them for the session so they're still available when the form is submitted.
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    for (const key of AD_PARAMS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    }
    const existing = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
    // New ad parameters replace old ones; otherwise keep the first landing page
    if (Object.keys(found).length || !existing) {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...found, landingPage: window.location.pathname + window.location.search })
      );
    }
  } catch {
    // Storage can be blocked (private mode, strict settings); tracking just degrades gracefully
  }
}

export function getAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

// Pushes the conversion event to Google Tag Manager's dataLayer.
// In GTM, a Custom Event trigger on "generate_lead" fires the Google Ads Conversion tag.
// Only called after the API confirms the lead was saved. No personal data is sent.
export function trackLeadConversion({ leadId, clinicType, budget, interestedIn }) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    lead_id: leadId,
    clinic_type: clinicType,
    budget_range: budget,
    interested_in: interestedIn,
  });
}
