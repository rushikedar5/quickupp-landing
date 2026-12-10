"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/Button";
import { CONSENT_CHANGED_EVENT, CONSENT_KEY, OPEN_SETTINGS_EVENT, readConsent, saveConsent } from "@/lib/consent";

// Read the saved choice from localStorage without a hydration mismatch:
// the server snapshot is "server" (render nothing), the browser reads the real value.
function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
  };
}
function getSnapshot() {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? "none";
  } catch {
    return "none";
  }
}

// Cookie banner required by the document's Cookie Policy (section 6):
// accept all, reject non-essential, or customise analytics and advertising separately.
export default function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, () => "server");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false); // fallback if storage is blocked
  const [customising, setCustomising] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: false, advertising: false });
  const panelRef = useRef(null);
  // The admin area is for the team, not site visitors: no consent banner there
  const inAdmin = usePathname()?.startsWith("/admin");

  useEffect(() => {
    const open = () => {
      const current = readConsent();
      setPrefs({ analytics: !!current?.analytics, advertising: !!current?.advertising });
      setCustomising(true);
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (settingsOpen) panelRef.current?.focus();
  }, [settingsOpen]);

  const visible = !inAdmin && (settingsOpen || (stored === "none" && !dismissed));
  if (!visible) return null;

  function choose(value) {
    saveConsent(value);
    setPrefs(value);
    setDismissed(true);
    setSettingsOpen(false);
    setCustomising(false);
  }

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-paper p-5 text-ink shadow-[0_24px_48px_-12px_rgba(16,36,59,0.25)] outline-none sm:bottom-6 md:inset-x-auto md:right-6"
    >
      <p className="font-display text-lg font-semibold">Your cookie choices</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">
        We use necessary cookies to run this site. With your permission, we’d also use analytics and advertising cookies
        to measure how our campaigns perform. See our{" "}
        <Link href="/cookie-policy" className="underline underline-offset-2">cookie policy</Link>.
      </p>

      {customising && (
        <fieldset className="mt-4 space-y-3 border-t border-line pt-4">
          <legend className="sr-only">Cookie categories</legend>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked disabled className="mt-0.5 size-4 accent-scrub" />
            <span><strong>Strictly necessary</strong><br /><span className="text-ink-2">Required for security and core features. Always on.</span></span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input type="checkbox" checked={prefs.analytics} onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })} className="mt-0.5 size-4 accent-scrub" />
            <span><strong>Analytics</strong><br /><span className="text-ink-2">Helps us understand how visitors use the site (Google Analytics).</span></span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input type="checkbox" checked={prefs.advertising} onChange={(e) => setPrefs({ ...prefs, advertising: e.target.checked })} className="mt-0.5 size-4 accent-scrub" />
            <span><strong>Advertising</strong><br /><span className="text-ink-2">Measures ad conversions (Google Ads, Meta Pixel).</span></span>
          </label>
        </fieldset>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {customising ? (
          <Button onClick={() => choose(prefs)} className="!px-4 !py-2.5 text-sm">Save choices</Button>
        ) : (
          <Button onClick={() => choose({ analytics: true, advertising: true })} className="!px-4 !py-2.5 text-sm">Accept all</Button>
        )}
        <Button variant="secondary" onClick={() => choose({ analytics: false, advertising: false })} className="!px-4 !py-2.5 text-sm">
          Reject non-essential
        </Button>
        {!customising && (
          <button type="button" onClick={() => setCustomising(true)} className="px-2 text-sm font-semibold text-scrub-deep underline underline-offset-2">
            Customize
          </button>
        )}
      </div>
    </div>
  );
}
