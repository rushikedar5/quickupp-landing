import Link from "next/link";
import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import { company, secondaryCta } from "@/content/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#approach", label: "Approach" },
  { href: "/#clients", label: "Clients" },
  { href: "/#faqs", label: "FAQs" },
];

export function Logo({ dark = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${company.name} home`}>
      <span className="grid size-8 place-items-center rounded-lg bg-scrub text-paper">
        <Icon name="plus" size={20} strokeWidth={3} />
      </span>
      <span className={`whitespace-nowrap font-display text-xl font-semibold tracking-tight ${dark ? "text-paper" : "text-ink"}`}>
        {company.name}
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="font-semibold text-ink-2 hover:text-ink">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={company.phoneHref} className="flex items-center gap-2 font-semibold text-ink lg:hidden" aria-label={`Call ${company.phone}`}>
            <Icon name="phone" size={20} />
            <span className="hidden sm:inline">{company.phone}</span>
          </a>
          <div className="hidden lg:block">
            <ButtonLink href="/#audit" variant="secondary" className="!py-2.5">
              {secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
