import Link from "next/link";
import { Container } from "../ui/Section";
import { Logo } from "./Header";
import CookieSettingsButton from "../CookieSettingsButton";
import { company } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-navy pb-28 pt-14 text-line md:pb-10">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">Strategic healthcare marketing, technology and measurable growth.</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-paper">Contact</p>
            <ul className="mt-3 space-y-2">
              <li><a href={company.phoneHref} className="hover:text-paper">{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className="hover:text-paper">{company.email}</a></li>
              <li className="leading-relaxed">{company.address}</li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-paper">Legal</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/privacy-policy" className="hover:text-paper">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-paper">Terms and conditions</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-paper">Cookie policy</Link></li>
              <li><CookieSettingsButton className="hover:text-paper" /></li>
            </ul>
          </div>
        </div>
        <p className="pt-6 text-sm">© 2026 {company.legalName}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
