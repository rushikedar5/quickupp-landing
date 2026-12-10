import { ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";
import { clients, primaryCta } from "@/content/site";

export default function Clients() {
  return (
    <Section id="clients" aria-labelledby="clients-title">
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_260px] lg:gap-20">
        <div className="max-w-3xl">
          <h2 id="clients-title" className="text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem]">{clients.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-2">{clients.lead}</p>
        </div>
        <p>
          <span className="block font-display text-7xl font-bold tracking-tight text-scrub">100+</span>
          <span className="mt-1 block text-ink-2">Hospitals and clinics we’ve partnered with.</span>
        </p>
      </div>

      <ul className="mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {clients.categories.map((c) => (
          <li key={c.title}>
            <p className="font-semibold">{c.title}</p>
            <p className="mt-1 text-sm text-ink-2">{c.text}</p>
          </li>
        ))}
      </ul>

      {/* Logo grid: replace placeholders with real client logos (grayscale SVG/PNG, max ~48px tall) */}
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="Client logos">
        {Array.from({ length: clients.logoSlots }, (_, i) => (
          <li key={i} className="grid h-[104px] place-items-center rounded-lg border-[1.5px] border-dashed border-line text-sm text-ink-2">
            Client logo
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
        <p className="font-display text-[1.375rem] font-semibold tracking-tight">{clients.nextPartner}</p>
        <ButtonLink href="#audit">{primaryCta}</ButtonLink>
      </div>
    </Section>
  );
}
