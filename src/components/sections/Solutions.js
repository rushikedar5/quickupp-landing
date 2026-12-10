import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section, SectionHeader } from "../ui/Section";
import { solutions } from "@/content/site";

export default function Solutions() {
  return (
    <Section id="services" aria-labelledby="services-title">
      <SectionHeader id="services-title" title={solutions.title} lead={solutions.lead} />
      <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.items.map((s) => (
          <li key={s.title} className="border-t-[1.5px] border-ink pt-7">
            <Icon name={s.icon} size={28} className="text-scrub" />
            <h3 className="mt-3.5 text-[1.375rem] font-semibold leading-snug tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{s.text}</p>
          </li>
        ))}
      </ul>
      <ButtonLink href="#audit" className="mt-14">{solutions.cta}</ButtonLink>
    </Section>
  );
}
