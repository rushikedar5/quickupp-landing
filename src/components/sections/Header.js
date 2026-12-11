import Image from "next/image";
import Link from "next/link";
import mark from "@/assets/brand/quickupp-mark.png";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import StickyHeader from "./StickyHeader";
import { company } from "@/content/site";
import { getContent } from "@/lib/content";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#approach", label: "Approach" },
  { href: "/#clients", label: "Clients" },
  { href: "/#faqs", label: "FAQs" },
];

// Mark: Quickupp Softech's own gradient "Q", cropped from the brand logo. The name beside it
// stays live text so it reads on both light surfaces (admin) and the dark header and footer.
function Mark() {
  return <Image src={mark} alt="" width={34} height={34} className="size-[34px] shrink-0" />;
}

// `link={false}` renders the brand without a link (used inside the admin panel, which shouldn't navigate away).
// `adaptive` follows the sticky header: white over the dark hero, carbon once the header turns light.
export function Logo({ dark = false, adaptive = false, link = true, nameClassName = "" }) {
  const tone = adaptive
    ? "text-white transition-colors duration-300 group-data-[solid=true]:text-carbon"
    : dark
      ? "text-white"
      : "text-carbon";
  const inner = (
    <>
      <Mark />
      <span className={`whitespace-nowrap text-[1.1875rem] font-bold tracking-[-0.02em] ${tone} ${nameClassName}`}>{company.name}</span>
    </>
  );
  if (!link) return <span className="flex items-center gap-2.5">{inner}</span>;
  return (
    <Link href="/#home" className="flex items-center gap-2.5" aria-label={`${company.name} home`}>
      {inner}
    </Link>
  );
}

export default async function Header({ overHero = false }) {
  // The brand name stays in code; phone and button text are editable in /admin/content
  const { company: contact, secondaryCta } = await getContent();
  return (
    <>
      <StickyHeader overHero={overHero}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-forest focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Container className="flex h-18 items-center justify-between gap-6">
          <Logo adaptive />
          <NavLinks links={links} />
          <div className="flex items-center gap-4">
            <MobileMenu links={links} cta={secondaryCta} phone={contact.phone} phoneHref={contact.phoneHref} />
            <div className="hidden lg:block">
              <ButtonLink href="/#audit" variant="light" className="py-3! group-data-[solid=true]:bg-forest group-data-[solid=true]:text-white group-data-[solid=true]:hover:bg-forest-deep">{secondaryCta}</ButtonLink>
            </div>
          </div>
        </Container>
      </StickyHeader>
    </>
  );
}
