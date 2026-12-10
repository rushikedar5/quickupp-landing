import { Section, SectionTitle } from "../ui/Section";
import AuditBadge from "../ui/AuditBadge";
import Node from "../ui/Node";
import { whyUs } from "@/content/site";

export default function WhyUs() {
  return (
    <Section aria-labelledby="why-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-10 lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id="why-title">
            <span className="sr-only">{whyUs.kicker} </span>
            {whyUs.title}
          </SectionTitle>
          <AuditBadge id="why-badge" size={124} />
        </div>
        <dl className="grid border-t border-carbon/12 sm:grid-cols-2 sm:gap-x-10">
          {whyUs.items.map((item, i) => (
            <div key={item.title} data-reveal style={{ "--i": i % 2 }} className="group flex gap-4 border-b border-carbon/12 py-6">
              <Node className="mt-1 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-125" />
              <div>
                <dt className="text-[1.1875rem] font-bold leading-snug tracking-[-0.02em]">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-carbon-2">{item.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
