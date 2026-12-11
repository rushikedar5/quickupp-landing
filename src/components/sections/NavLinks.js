"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Header links with a scroll-spy: the link for the section under the header is marked current.
// Between the listed sections (e.g. Specialities) nothing is marked, which is honest about where you are.
export default function NavLinks({ links }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = links.map((l) => l.href.split("#")[1]);
    let frame = 0;
    const update = () => {
      frame = 0;
      // the line just below the sticky header, where a nav jump lands a section
      const line = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 8;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links]);

  return (
    <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
      {links.map((l) => {
        const on = l.href.endsWith(`#${active}`) && active;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={on ? "location" : undefined}
            className={`relative py-1 text-[0.9375rem] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-lime group-data-[solid=true]:after:bg-forest after:transition-transform after:duration-300 after:ease-[var(--ease-out-expo)] hover:text-white group-data-[solid=true]:hover:text-carbon hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
              on ? "text-white group-data-[solid=true]:text-carbon after:scale-x-100" : "text-forest-ink group-data-[solid=true]:text-carbon-2 after:scale-x-0"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
