// Google Consent Mode v2 + cookie preferences, as described in the document's Cookie Policy:
// non-essential (analytics and advertising) tracking stays off until the visitor agrees.

export const CONSENT_KEY = "qu_consent";
export const OPEN_SETTINGS_EVENT = "qu:open-cookie-settings";
export const CONSENT_CHANGED_EVENT = "qu:consent-changed";

// Runs inline in <head> before Google Tag Manager loads.
export const consentDefaultsScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted',
  wait_for_update: 500
});
try {
  var c = JSON.parse(localStorage.getItem('${CONSENT_KEY}') || 'null');
  if (c) gtag('consent', 'update', {
    analytics_storage: c.analytics ? 'granted' : 'denied',
    ad_storage: c.advertising ? 'granted' : 'denied',
    ad_user_data: c.advertising ? 'granted' : 'denied',
    ad_personalization: c.advertising ? 'granted' : 'denied'
  });
} catch (e) {}
`;

export function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
  } catch {
    return null;
  }
}

export function saveConsent({ analytics, advertising }) {
  const value = { analytics, advertising, savedAt: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {}
  window.dataLayer = window.dataLayer || [];
  // gtag() pushes an Arguments object; mirror that shape so GTM reads it as a consent command
  window.dataLayer.push(
    (function () {
      return arguments;
    })("consent", "update", {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: advertising ? "granted" : "denied",
      ad_user_data: advertising ? "granted" : "denied",
      ad_personalization: advertising ? "granted" : "denied",
    })
  );
  window.dataLayer.push({ event: "consent_updated" });
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  return value;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
