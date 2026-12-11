import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section, SectionHeader } from "../ui/Section";
import { getContent } from "@/lib/content";
import { backgrounds } from "@/content/photos";

// Six services on the forest band. All cards are dark; the one you point at turns lime
// (styles in globals.css under "Service cards").
function Service({ s, i }) {
  return (
    <li data-reveal style={{ "--i": i }} className="service-card group flex flex-col rounded-[22px] p-7">
      <div className="flex h-full flex-col">
        <span className="grid size-11 place-items-center rounded-full bg-forest text-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-12 group-hover:scale-110">
          <Icon name={s.icon} size={20} strokeWidth={1.7} />
        </span>
        <h3 className="service-rule mt-6 border-b pb-4 text-[1.25rem] font-bold leading-snug tracking-[-0.02em]">{s.title}</h3>
        <p className="service-text mt-4 leading-relaxed">{s.text}</p>
      </div>
    </li>
  );
}

export default async function Solutions() {
  const { solutions } = await getContent();
  return (
    <Section id="services" tone="forest" bg={backgrounds.services} aria-labelledby="services-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader id="services-title" title={solutions.title} lead={solutions.lead} leadClass="text-forest-ink" />
        <ButtonLink data-reveal href="#audit" variant="secondary" className="shrink-0 self-start border-0 lg:self-end">{solutions.cta}</ButtonLink>
      </div>
      <ul className="service-grid mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.items.map((s, i) => (
          <Service key={s.title} s={s} i={i % 3} />
        ))}
      </ul>
    </Section>
  );
}
