"use client";
import { openCookieSettings } from "@/lib/consent";

export default function CookieSettingsButton({ className = "" }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
