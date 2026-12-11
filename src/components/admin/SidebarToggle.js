"use client";

import { useSyncExternalStore } from "react";
import Icon from "@/components/ui/Icon";

const KEY = "qu-admin-sidebar";

// Reads the collapsed state straight from <html data-sidebar>, the single source of truth.
const subscribe = (onChange) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-sidebar"] });
  return () => mo.disconnect();
};
const isCollapsed = () => document.documentElement.dataset.sidebar === "collapsed";

// Collapses the admin sidebar to icons, or expands it to icons and names. The choice is kept
// in localStorage and applied to <html data-sidebar> (the admin layout restores it before paint).
export default function SidebarToggle() {
  const collapsed = useSyncExternalStore(subscribe, isCollapsed, () => false);

  const toggle = () => {
    const next = !collapsed;
    if (next) document.documentElement.dataset.sidebar = "collapsed";
    else delete document.documentElement.dataset.sidebar;
    try {
      localStorage.setItem(KEY, next ? "collapsed" : "expanded");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={!collapsed}
      aria-label={collapsed ? "Expand menu" : "Collapse menu"}
      title={collapsed ? "Expand menu" : "Collapse menu"}
      className="grid size-10 shrink-0 place-items-center rounded-xl text-forest-ink transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
    >
      <Icon name={collapsed ? "panelOpen" : "panelClose"} size={20} strokeWidth={1.7} />
    </button>
  );
}
