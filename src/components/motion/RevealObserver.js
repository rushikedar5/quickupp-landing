"use client";

import { useEffect } from "react";

// Fades [data-reveal] elements up as they enter the viewport.
// Anything already on screen at mount is marked revealed first, so nothing flashes;
// only content below the fold is hidden, and only once JavaScript is running.
export default function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return;

    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add("in");
    });
    root.classList.add("rv");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
