import Icon from "../ui/Icon";
import { Section } from "../ui/Section";
import LeadForm from "./LeadForm";
import { leadSection } from "@/content/site";

// Sections 9 (lead generation CTA) and 10 (lead form) from the document, side by side.
export default function LeadSection() {
  return (
    <Section id="audit" tone="mist" aria-labelledby="audit-title">
      <div className="grid items-start gap-12 lg:grid-cols-[460px_1fr] lg:gap-20">
        <div className="flex flex-col gap-6 lg:pt-4">
          <h2 id="audit-title" className="text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem]">{leadSection.title}</h2>
          <p className="text-lg leading-relaxed text-ink-2">{leadSection.lead}</p>
          <div className="rounded-2xl bg-paper p-6">
            <p className="font-display text-[1.375rem] font-semibold tracking-tight">{leadSection.offerTitle}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{leadSection.offerText}</p>
            <ul className="mt-4 space-y-2.5">
              {leadSection.assurances.map((a) => (
                <li key={a} className="flex items-center gap-2.5 font-semibold">
                  <Icon name="check" size={20} strokeWidth={2.4} className="text-scrub" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rounded-[20px] bg-paper p-6 shadow-[0_24px_48px_-12px_rgba(16,36,59,0.08)] sm:p-10">
          <LeadForm />
        </div>
      </div>
    </Section>
  );
}
