import { Section, SectionTitle } from "../ui/Section";
import Node from "../ui/Node";
import { specialities } from "@/content/site";

export default function Specialities() {
  return (
    <Section aria-labelledby="specialities-title">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <SectionTitle id="specialities-title">{specialities.title}</SectionTitle>
        <p data-reveal style={{ "--i": 1 }} className="text-[1.0625rem] leading-relaxed text-carbon-2">
          {specialities.lead}
        </p>
      </div>
      <ul className="mt-12 grid border-t border-carbon/12 sm:grid-cols-2 lg:grid-cols-3">
        {specialities.items.map((item, i) => (
          <li key={item} data-reveal style={{ "--i": i }} className="group flex items-center justify-between gap-4 border-b border-carbon/12 py-7 sm:odd:pr-8 lg:px-0 lg:[&:not(:nth-child(3n+1))]:pl-8 lg:[&:not(:nth-child(3n))]:border-r lg:[&:not(:nth-child(3n))]:pr-8">
            <span className="text-[1.375rem] font-bold tracking-[-0.025em] transition-[transform,color] duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 group-hover:text-forest md:text-[1.5rem]">{item}</span>
            <Node className="scale-50 opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100" />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-carbon-2">{specialities.note}</p>
    </Section>
  );
}
