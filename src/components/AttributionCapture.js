"use client";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/tracking";

// Saves gclid / UTM parameters from the ad click so they can be attached to the lead.
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
