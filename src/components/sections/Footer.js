import Link from "next/link";
import { Container } from "../ui/Section";
import { Logo } from "./Header";
import CookieSettingsButton from "../CookieSettingsButton";
import { getContent } from "@/lib/content";

export default async function Footer() {
  const { company } = await getContent();
  const link = "transition-colors hover:text-white";
  return (
    <footer className="on-forest bg-forest-deep pb-10 pt-16 text-white/70">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed">Strategic healthcare marketing, technology and measurable growth.</p>
          </div>
          <div className="text-[0.9375rem]">
            <p className="font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-2.5">
              <li><a href={company.phoneHref} className={`tnum ${link}`}>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className={link}>{company.email}</a></li>
              <li className="max-w-[18rem] leading-relaxed">{company.address}</li>
            </ul>
          </div>
          <div className="text-[0.9375rem]">
            <p className="font-semibold text-white">Legal</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/privacy-policy" className={link}>Privacy policy</Link></li>
              <li><Link href="/terms" className={link}>Terms and conditions</Link></li>
              <li><Link href="/cookie-policy" className={link}>Cookie policy</Link></li>
              <li><CookieSettingsButton className={link} /></li>
            </ul>
          </div>
        </div>
        <p className="pt-6 text-sm">© 2026 {company.legalName}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
