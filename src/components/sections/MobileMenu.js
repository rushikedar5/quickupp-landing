"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";

// Menu toggle for screens below the desktop nav (lg). Opens a panel under the sticky header with
// the section links, the main call to action and the phone number. Closes on link tap, Escape,
// a tap outside, or when the screen grows to desktop width.
export default function MobileMenu({ links, cta, phone, phoneHref }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e) => e.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full border border-carbon/15 text-carbon transition-colors hover:border-carbon/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        {/* Three bars that fold into a cross */}
        <span aria-hidden="true" className="relative block h-3 w-[18px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`absolute left-0 block h-[1.6px] w-full rounded-full bg-current transition-[top,rotate,opacity] duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none ${
                open
                  ? i === 1
                    ? "top-1/2 -translate-y-1/2 opacity-0"
                    : `top-1/2 -translate-y-1/2 ${i === 0 ? "rotate-45" : "-rotate-45"}`
                  : i === 0
                    ? "top-0"
                    : i === 1
                      ? "top-1/2 -translate-y-1/2"
                      : "top-full -translate-y-full"
              }`}
            />
          ))}
        </span>
      </button>

      {/* Tap outside to close. Positioned from the header, not fixed: the header's backdrop blur makes it the containing block for fixed children. */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`absolute inset-x-0 top-full h-dvh bg-carbon/25 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full border-b border-carbon/8 bg-white shadow-[0_24px_40px_-24px_rgb(21_32_27/0.35)] transition-[opacity,translate] duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="mx-auto w-full max-w-page px-5 pb-6 pt-2 sm:px-8">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-carbon/8">
                <Link href={l.href} onClick={close} className="flex items-center justify-between py-4 text-[1.125rem] font-semibold text-carbon">
                  {l.label}
                  <Icon name="arrowRight" size={18} strokeWidth={1.6} className="text-carbon-3" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#audit" onClick={close} className="w-full justify-between py-3.5! sm:w-auto">
              {cta}
            </ButtonLink>
            <a href={phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-carbon/20 px-5 py-3.5 font-semibold text-carbon">
              <Icon name="phone" size={17} strokeWidth={1.6} />
              <span className="tnum">{phone}</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
