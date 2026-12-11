"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import LogoutButton from "./LogoutButton";

// Admin menu for screens below the sidebar (lg): the same pattern as the website's mobile menu.
// A round three-line button folds into a cross and drops a panel under the top bar with every
// admin screen, View website and Sign out. Closes on a link tap, Escape, a tap outside, or when
// the screen grows to desktop width.
export default function AdminMobileMenu({ groups, active }) {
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
  const current = groups.flatMap((g) => g.items).find((i) => i.key === active);

  return (
    <div className="flex items-center gap-3">
      {current && <span className="hidden text-[0.875rem] font-semibold text-forest-ink sm:block">{current.label}</span>}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="admin-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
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

      {/* Tap outside to close. Positioned from the top bar (its backdrop blur contains fixed children). */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`absolute inset-x-0 top-full h-dvh bg-carbon/40 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div
        id="admin-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full border-t border-white/8 bg-forest-deep shadow-[0_24px_40px_-24px_rgb(0_0_0/0.5)] transition-[opacity,translate] duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Admin" className="mx-auto w-full max-w-2xl px-5 pb-5 pt-3 sm:px-8">
          {groups.map((g) => (
            <div key={g.label} className="mb-3">
              <p className="px-1 pb-1 pt-2 text-[0.75rem] font-semibold text-forest-ink/70">{g.label}</p>
              <ul>
                {g.items.map((item) => {
                  const on = item.key === active;
                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={on ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lime ${
                          on ? "bg-forest-2 text-white" : "text-white hover:bg-white/5"
                        }`}
                      >
                        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${on ? "bg-lime text-forest-deep" : "bg-white/6 text-forest-ink"}`}>
                          <Icon name={item.icon} size={18} strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[1rem] font-semibold tracking-[-0.01em]">{item.label}</span>
                          <span className="block text-[0.8125rem] text-forest-ink">{item.hint}</span>
                        </span>
                        <Icon name="arrowRight" size={17} strokeWidth={1.6} className="text-forest-ink" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-forest-line pt-4">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 text-[0.875rem] font-semibold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              View website <Icon name="arrowRight" size={15} className="-rotate-45" />
            </a>
            <LogoutButton className="rounded-full px-3 py-2.5" />
          </div>
        </nav>
      </div>
    </div>
  );
}
