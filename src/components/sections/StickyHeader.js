"use client";

import { useEffect, useState } from "react";

// The sticky header takes the colour of what it sits on: dark while it overlaps the dark hero,
// light (white) once the hero has scrolled away and on pages without a hero (legal pages).
// Children style themselves with `group-data-[solid=true]:` variants.
// `overHero` sets the first paint (before scroll is known) so the homepage does not flash light.
export default function StickyHeader({ overHero = false, children }) {
  const [solid, setSolid] = useState(!overHero);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.getElementById("site-header");
      const h = header ? header.offsetHeight : 72;
      setSolid(hero.getBoundingClientRect().bottom <= h);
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

  return (
    <header
      id="site-header"
      data-solid={solid}
      className={`group sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color] duration-300 ease-out ${
        solid ? "border-carbon/8 bg-white/95 text-carbon" : "on-forest border-white/8 bg-forest-deep/95 text-white"
      }`}
    >
      {children}
    </header>
  );
}
