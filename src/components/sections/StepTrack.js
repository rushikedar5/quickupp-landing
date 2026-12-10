"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-driven step track: the forest line fills as the section moves up the screen,
// and each node turns "reached" when the line passes it. Without JS everything renders complete.
export default function StepTrack({ steps }) {
  const listRef = useRef(null);
  const nodeRefs = useRef([]);
  const [geo, setGeo] = useState(null); // track position: { horizontal, start, length }
  const [fill, setFill] = useState(1); // 0..1 along the track
  const [reached, setReached] = useState(steps.length); // how many nodes the line has passed

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const nodes = nodeRefs.current.filter(Boolean);
      if (nodes.length < 2) return;
      const box = list.getBoundingClientRect();
      const first = nodes[0].getBoundingClientRect();
      const last = nodes[nodes.length - 1].getBoundingClientRect();
      const horizontal = Math.abs(last.top - first.top) < 4;

      const center = (r) => (horizontal ? r.left + r.width / 2 - box.left : r.top + r.height / 2 - box.top);
      const start = center(first);
      const length = center(last) - start;
      setGeo({ horizontal, start, length });

      // How far the reading line (62% down the viewport) has travelled along the track
      const vh = window.innerHeight;
      let p;
      if (horizontal) {
        // Whole row on one line: start at zero when the section reaches the top of the screen
        // (where the "Approach" nav link lands, just under the sticky header), then fill over
        // the next 35% of a screen of scrolling, before the row slides under the header.
        const section = list.closest("section") || list;
        const landing = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        p = (landing + 2 - section.getBoundingClientRect().top) / (vh * 0.35);
      } else {
        p = (vh * 0.62 - (box.top + start)) / length;
      }
      p = Math.min(1, Math.max(0, p));
      setFill(p);

      const at = p * length;
      const count = nodes.filter((n) => center(n.getBoundingClientRect()) - start <= at + 1).length;
      setReached(count);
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
  }, []);

  const trackStyle = geo
    ? geo.horizontal
      ? { left: geo.start, width: geo.length, top: 16.5, height: 3 }
      : { top: geo.start, height: geo.length, left: 16.5, width: 3 }
    : undefined;

  return (
    <ol ref={listRef} className="relative mt-16 grid gap-12 lg:grid-cols-5 lg:gap-6">
      <div
        className={`absolute rounded-full bg-carbon/10 ${geo ? "" : "bottom-4 left-4 top-4 w-[3px] lg:bottom-auto lg:left-4 lg:right-4 lg:top-4 lg:h-[3px] lg:w-auto"}`}
        style={trackStyle}
        aria-hidden="true"
      >
        <div
          className="h-full w-full origin-top-left rounded-full bg-forest transition-transform duration-150 ease-out"
          style={{ transform: geo?.horizontal ? `scaleX(${fill})` : `scaleY(${fill})` }}
        />
      </div>

      {steps.map((step, i) => {
        const done = i < reached;
        const current = done && i === reached - 1;
        return (
          <li key={step.title} className="relative pl-14 lg:pl-0 lg:pt-14">
            <span
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              className={`tnum absolute left-0 top-0 grid size-9 place-items-center rounded-full border-[3px] text-[0.875rem] font-bold shadow-[0_0_0_5px_var(--color-ground)] transition-[background-color,border-color,color,transform] duration-300 ease-[var(--ease-out-expo)] ${
                current
                  ? "scale-110 border-lime bg-forest text-lime"
                  : done
                    ? "border-lime bg-white text-forest"
                    : "border-carbon/15 bg-white text-carbon-3"
              }`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className={`transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] ${done ? "opacity-100" : "translate-y-1.5 opacity-55"}`}>
              <h3 className="text-[1.25rem] font-bold leading-snug tracking-[-0.02em]">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-carbon-2">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
