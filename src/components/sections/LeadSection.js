import { Section, SectionTitle } from "../ui/Section";
import Node from "../ui/Node";
import LeadForm from "./LeadForm";
import { getContent } from "@/lib/content";
import { backgrounds } from "@/content/photos";

// Sections 9 (lead generation CTA) and 10 (lead form), side by side on the forest band.
export default async function LeadSection() {
  const { leadSection, company } = await getContent();
  return (
    <Section id="audit" tone="forest" bg={backgrounds.audit} aria-labelledby="audit-title">
      <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionTitle id="audit-title">{leadSection.title}</SectionTitle>
          <p data-reveal style={{ "--i": 1 }} className="mt-5 text-[1.0625rem] leading-relaxed text-forest-ink">
            {leadSection.lead}
          </p>

          <div data-reveal style={{ "--i": 2 }} className="mt-6 rounded-[22px] bg-forest-2 p-5 sm:mt-10 sm:p-7">
            <div>
              {/* On phones the form card right below carries the same headline, so the offer copy is skipped there */}
              <div className="hidden sm:block">
                <p className="text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-lime">{leadSection.offerTitle}</p>
                <p className="mt-3 leading-relaxed text-forest-ink">{leadSection.offerText}</p>
              </div>
              <ul className="space-y-3 sm:mt-5 sm:border-t sm:border-forest-line sm:pt-5">
                {leadSection.assurances.map((a) => (
                  <li key={a} className="flex items-center gap-3 font-semibold">
                    <Node tone="forest" size={14} />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div data-reveal style={{ "--i": 1 }} className="rounded-[22px] bg-white p-5 text-carbon sm:p-8">
          <LeadForm
            phone={company.phone}
            phoneHref={company.phoneHref}
            title={leadSection.formTitle}
            lead={leadSection.formLead}
            submit={leadSection.submit}
          />
        </div>
      </div>
    </Section>
  );
}
