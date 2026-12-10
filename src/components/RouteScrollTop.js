"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Opening a new page (terms, privacy, cookie policy…) starts at its top, instantly.
// Next.js otherwise keeps the old scroll position while the new page is "visible".
// Links to a section (/#faqs) keep their jump; the first load is left to the browser.
export default function RouteScrollTop() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
