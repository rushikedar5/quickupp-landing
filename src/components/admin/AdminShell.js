import Link from "next/link";
import { Logo } from "@/components/sections/Header";
import Icon from "@/components/ui/Icon";
import LogoutButton from "./LogoutButton";
import AdminHistoryGuard from "./AdminHistoryGuard";
import SidebarToggle from "./SidebarToggle";
import AdminMobileMenu from "./AdminMobileMenu";

// Admin navigation, grouped by what each screen controls. Add new settings screens here.
const groups = [
  {
    label: "Enquiries",
    items: [{ href: "/admin", key: "leads", label: "Leads", icon: "list", hint: "Form submissions" }],
  },
  {
    label: "Website",
    items: [
      { href: "/admin/content", key: "content", label: "Page content", icon: "pen", hint: "Text on the landing page" },
      { href: "/admin/clients", key: "clients", label: "Clients", icon: "layout", hint: "Logo strip" },
    ],
  },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

function NavItem({ item, active }) {
  const on = active === item.key;
  return (
    <Link
      href={item.href}
      aria-current={on ? "page" : undefined}
      title={item.label}
      className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors collapsed:justify-center collapsed:px-0 ${focus} ${
        on ? "bg-forest-2 text-white" : "text-forest-ink hover:bg-white/5 hover:text-white"
      }`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors ${
          on ? "bg-lime text-forest-deep" : "bg-white/6 text-forest-ink group-hover:text-white"
        }`}
      >
        <Icon name={item.icon} size={17} strokeWidth={1.8} />
      </span>
      <span className="min-w-0 collapsed:sr-only">
        <span className="block truncate text-[0.875rem] font-semibold">{item.label}</span>
        <span className={`block truncate text-[0.75rem] ${on ? "text-forest-ink" : "text-forest-ink/70"}`}>{item.hint}</span>
      </span>
    </Link>
  );
}

// Frame for every signed-in admin screen: a forest sidebar on large screens (the same dark world
// as the website's header and hero), a forest top bar with tabs on small ones, then the page
// title and content on the light ground.
export default function AdminShell({ active, title, lead, actions, children }) {
  return (
    <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:transition-[grid-template-columns] lg:duration-300 lg:ease-[var(--ease-out-expo)] lg:collapsed:grid-cols-[5.5rem_minmax(0,1fr)]">
      <AdminHistoryGuard />

      {/* Sidebar (large screens) */}
      <aside className="on-forest hidden overflow-hidden bg-forest-deep text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        {/* Logo left, collapse button right; collapsed, the mark sits above the expand button */}
        <div className="flex h-18 shrink-0 items-center justify-between gap-2 pl-5 pr-3 collapsed:h-auto collapsed:flex-col collapsed:justify-start collapsed:gap-3 collapsed:px-0 collapsed:py-4">
          <Logo dark link={false} nameClassName="collapsed:sr-only" />
          <SidebarToggle />
        </div>
        <nav aria-label="Admin" className="flex-1 overflow-y-auto overflow-x-hidden px-3 pb-6 pt-4">
          {groups.map((g, gi) => (
            <div key={g.label} className="mb-7 collapsed:mb-4">
              <p className="mb-2 px-3 text-[0.75rem] font-semibold text-forest-ink/70 collapsed:sr-only">{g.label}</p>
              {gi > 0 && <hr aria-hidden="true" className="mx-auto mb-4 hidden w-8 border-forest-line collapsed:block" />}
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
        <div className="space-y-1 border-t border-forest-line/70 p-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            title="View website"
            className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.875rem] font-semibold text-forest-ink transition-colors hover:bg-white/5 hover:text-white collapsed:justify-center collapsed:px-0 ${focus}`}
          >
            <Icon name="arrowRight" size={17} className="shrink-0 -rotate-45" />
            <span className="collapsed:sr-only">View website</span>
          </a>
          <LogoutButton className="w-full rounded-2xl px-3 py-2.5 collapsed:justify-center collapsed:px-0" labelClassName="collapsed:sr-only" />
        </div>
        <div aria-hidden="true" className="hatch h-5" />
      </aside>

      {/* Top bar (small screens) */}
      <header className="on-forest sticky top-0 z-30 border-b border-white/8 bg-forest-deep/95 text-white backdrop-blur-md lg:hidden">
        <div className="flex h-16 items-center justify-between gap-4 px-5 sm:px-8">
          <Logo dark link={false} />
          <AdminMobileMenu groups={groups} active={active} />
        </div>
      </header>

      {/* Work area: light, so forms and tables read like the light sections of the site */}
      <main className="min-w-0 bg-ground px-5 py-8 text-carbon sm:px-8 lg:min-h-screen lg:px-12 lg:py-12">
        <div className="mx-auto max-w-6xl">
          {title && (
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.035em]">{title}</h1>
                {lead && <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-carbon-2">{lead}</p>}
              </div>
              {actions}
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
