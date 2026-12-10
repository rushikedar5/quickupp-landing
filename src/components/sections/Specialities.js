import Icon from "../ui/Icon";
import { Section, SectionHeader } from "../ui/Section";
import { specialities } from "@/content/site";

export default function Specialities() {
  return (
    <Section tone="mist" aria-labelledby="specialities-title">
      <div className="grid items-end gap-6 lg:grid-cols-[620px_1fr] lg:gap-20">
        <SectionHeader id="specialities-title" title={specialities.title} />
        <p className="text-lg leading-relaxed text-ink-2">{specialities.lead}</p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specialities.items.map((item) => (
          <li key={item} className="flex items-center justify-between gap-4 rounded-2xl bg-paper p-7 font-display text-[1.375rem] font-semibold tracking-tight">
            {item}
            <Icon name="plus" size={20} strokeWidth={2} className="shrink-0 text-scrub" />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-ink-2">{specialities.note}</p>
    </Section>
  );
}
