import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section, SectionHeader } from "../ui/Section";
import { solutions } from "@/content/site";

// Six services on the forest band. Google Ads leads, so its card is the lime one.
function Service({ s, lead, i }) {
  return (
    <li
      data-reveal
      style={{ "--i": i }}
      className={`group flex flex-col rounded-[22px] p-7 transition-colors duration-300 ${lead ? "bg-lime text-forest-deep" : "bg-forest-2 text-white hover:bg-[#2f5245]"}`}
    >
      <div className="flex h-full flex-col">
        <span className="grid size-11 place-items-center rounded-full bg-forest text-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-12 group-hover:scale-110">
          <Icon name={s.icon} size={20} strokeWidth={1.7} />
        </span>
        <h3 className={`mt-6 border-b pb-4 text-[1.25rem] font-bold leading-snug tracking-[-0.02em] ${lead ? "border-forest/20" : "border-forest-line"}`}>{s.title}</h3>
        <p className={`mt-4 leading-relaxed ${lead ? "text-forest-deep/80" : "text-forest-ink"}`}>{s.text}</p>
      </div>
    </li>
  );
}

export default function Solutions() {
  return (
    <Section id="services" tone="forest" aria-labelledby="services-title">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader id="services-title" title={solutions.title} lead={solutions.lead} leadClass="text-forest-ink" />
        <ButtonLink data-reveal href="#audit" variant="secondary" className="shrink-0 self-start border-0 md:self-end">{solutions.cta}</ButtonLink>
      </div>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.items.map((s, i) => (
          <Service key={s.title} s={s} lead={i === 0} i={i % 3} />
        ))}
      </ul>
    </Section>
  );
}
