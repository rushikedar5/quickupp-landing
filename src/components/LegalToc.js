"use client";

import { useEffect, useRef, useState } from "react";

// "On this page" list with a scroll-spy: the section being read is marked, and a forest
// track fills the rail down to it, so you can see how far through the policy you are.
export default function LegalToc({ toc }) {
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const listRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = 0;
      toc.forEach((t, i) => {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      // at the very bottom of the page, the last (often short) section is the one being read
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = toc.length - 1;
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
  }, [toc]);

  // Size the track to the active item, and keep that item in view when the list scrolls on its own
  useEffect(() => {
    const item = itemRefs.current[active];
    if (!item) return;
    setFill(item.offsetTop + item.offsetHeight);
    const box = listRef.current?.closest("aside");
    if (box && box.scrollHeight > box.clientHeight) {
      const top = item.offsetTop - box.clientHeight / 2;
      box.scrollTo({ top, behavior: "smooth" });
    }
  }, [active]);

  return (
    <ol ref={listRef} className="relative mt-4 space-y-0.5">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 rounded-full bg-rule" />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 w-0.5 rounded-full bg-forest transition-[height] duration-500 ease-[var(--ease-out-expo)]"
        style={{ height: fill }}
      />
      {toc.map((t, i) => {
        const on = i === active;
        const read = i < active;
        return (
          <li
            key={t.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
          >
            <a
              href={`#${t.id}`}
              aria-current={on ? "location" : undefined}
              className={`flex gap-2.5 py-1.5 pl-4 text-[0.875rem] leading-snug transition-colors duration-300 hover:text-carbon ${
                on ? "font-semibold text-carbon" : read ? "text-carbon-2" : "text-carbon-3"
              }`}
            >
              {t.num && (
                <span className={`tnum grid size-5 shrink-0 place-items-center rounded-full text-[0.6875rem] transition-colors duration-300 ${on ? "bg-lime text-forest-deep" : ""}`}>
                  {t.num}
                </span>
              )}
              {t.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
