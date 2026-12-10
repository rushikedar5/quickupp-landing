import Link from "next/link";
import { Logo } from "@/components/sections/Header";
import Icon from "@/components/ui/Icon";
import LogoutButton from "./LogoutButton";
import AdminHistoryGuard from "./AdminHistoryGuard";

// Admin navigation, grouped by what each screen controls. Add new settings screens here.
const groups = [
  {
    label: "Enquiries",
    items: [{ href: "/admin", key: "leads", label: "Leads", icon: "list", hint: "Form submissions" }],
  },
  {
    label: "Website content",
    items: [{ href: "/admin/clients", key: "clients", label: "Clients", icon: "layout", hint: "Logo strip" }],
  },
];

function NavItem({ item, active, compact = false }) {
  const on = active === item.key;
  return (
    <Link
      href={item.href}
      aria-current={on ? "page" : undefined}
      className={`group flex items-center gap-3 rounded-xl transition-colors ${compact ? "px-3 py-1.5" : "px-3 py-2.5"} ${
        on ? "bg-forest text-white" : "text-carbon-2 hover:bg-ground hover:text-carbon"
      }`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${compact ? "hidden" : ""} ${
          on ? "bg-lime text-forest-deep" : "bg-ground text-carbon-2 group-hover:bg-white"
        }`}
      >
        <Icon name={item.icon} size={16} strokeWidth={1.8} />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.875rem] font-semibold">{item.label}</span>
        {!compact && <span className={`block text-[0.75rem] ${on ? "text-forest-ink" : "text-carbon-3"}`}>{item.hint}</span>}
      </span>
    </Link>
  );
}

// Frame for every signed-in admin screen: sidebar navigation on large screens,
// a compact top bar on small ones, then the page title and content.
export default function AdminShell({ active, title, lead, actions, children }) {
  return (
    <div className="lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <AdminHistoryGuard />
      {/* Sidebar (large screens) */}
      <aside className="hidden border-r border-carbon/8 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex h-16 items-center border-b border-carbon/8 px-5">
          <Logo link={false} />
        </div>
        <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-6">
          {groups.map((g) => (
            <div key={g.label} className="mb-6">
              <p className="mb-2 px-3 text-[0.75rem] font-semibold text-carbon-3">{g.label}</p>
              <ul className="space-y-1">
                {g.items.map((item) => (
                  <li key={item.key}>
                    <NavItem item={item} active={active} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="space-y-1 border-t border-carbon/8 p-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.875rem] font-semibold text-carbon-2 transition-colors hover:bg-ground hover:text-carbon"
          >
            View website
            <Icon name="arrowRight" size={16} className="-rotate-45" />
          </a>
          <LogoutButton className="w-full rounded-xl px-3 py-2.5" />
        </div>
      </aside>

      {/* Top bar (small screens) */}
      <header className="sticky top-0 z-30 border-b border-carbon/8 bg-white/95 backdrop-blur-sm lg:hidden">
        <div className="flex h-14 items-center justify-between gap-4 px-5">
          <Logo link={false} />
          <LogoutButton />
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-2">
          {groups.flatMap((g) => g.items).map((item) => (
            <NavItem key={item.key} item={item} active={active} compact />
          ))}
        </nav>
      </header>

      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[1.875rem] font-bold tracking-[-0.03em]">{title}</h1>
              {lead && <p className="mt-1.5 max-w-2xl text-[0.9375rem] text-carbon-2">{lead}</p>}
            </div>
            {actions}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
