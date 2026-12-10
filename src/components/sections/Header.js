import Link from "next/link";
import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import NavLinks from "./NavLinks";
import { company, secondaryCta } from "@/content/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#approach", label: "Approach" },
  { href: "/#clients", label: "Clients" },
  { href: "/#faqs", label: "FAQs" },
];

// Mark: a lime disc holding the forest "Q" counter, drawn rather than typed.
function Mark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <circle cx="16" cy="16" r="16" fill="var(--color-lime)" />
      <circle cx="15.5" cy="15.5" r="7" fill="none" stroke="var(--color-forest)" strokeWidth="3.2" />
      <path d="m19.5 19.5 4 4" stroke="var(--color-forest)" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

// `link={false}` renders the brand without a link (used inside the admin panel, which shouldn't navigate away).
export function Logo({ dark = false, link = true }) {
  const inner = (
    <>
      <Mark />
      <span className={`whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-carbon"}`}>{company.name}</span>
    </>
  );
  if (!link) return <span className="flex items-center gap-2.5">{inner}</span>;
  return (
    <Link href="/#home" className="flex items-center gap-2.5" aria-label={`${company.name} home`}>
      {inner}
    </Link>
  );
}

export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-carbon/8 bg-white/95 backdrop-blur-sm">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-carbon focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Container className="flex h-18 items-center justify-between gap-6">
          <Logo />
          <NavLinks links={links} />
          <div className="flex items-center gap-4">
            <a href={company.phoneHref} className="grid size-10 place-items-center rounded-full border border-carbon/15 text-carbon md:hidden" aria-label={`Call ${company.phone}`}>
              <Icon name="phone" size={18} strokeWidth={1.6} />
            </a>
            <div className="hidden lg:block">
              <ButtonLink href="/#audit" className="py-3!">{secondaryCta}</ButtonLink>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
