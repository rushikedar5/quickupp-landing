"use client";

import { useEffect, useState } from "react";
import Icon from "../ui/Icon";
import { company } from "@/content/site";

// Sticky bottom bar on phones: most ad clicks come from mobile, so the two key actions stay in reach.
// It slides away while the audit form is on screen (the CTA would be redundant and would cover
// the form), and while any field has focus (the on-screen keyboard would push it over the inputs).
export default function MobileCtaBar() {
  const [formInView, setFormInView] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const target = document.getElementById("audit");
    let observer;
    if (target) {
      observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { threshold: 0.15 });
      observer.observe(target);
    }

    const isField = (el) => el?.matches?.("input, select, textarea");
    const onFocusIn = (e) => isField(e.target) && setTyping(true);
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const hidden = formInView || typing;

  return (
    <div
      aria-hidden={hidden}
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-carbon/10 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <a href={company.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-carbon/25 py-3 font-semibold text-carbon">
        <Icon name="phone" size={18} strokeWidth={1.6} /> Call us
      </a>
      <a href="#audit" className="flex flex-[1.6] items-center justify-center rounded-full bg-forest py-3 font-semibold text-white">
        Get free growth audit
      </a>
    </div>
  );
}
