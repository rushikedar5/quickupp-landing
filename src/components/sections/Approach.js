import { Section, SectionHeader } from "../ui/Section";
import { approach } from "@/content/site";

export default function Approach() {
  return (
    <Section id="approach" aria-labelledby="approach-title">
      <SectionHeader id="approach-title" title={approach.title} lead={approach.lead} />
      <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {approach.steps.map((step, i) => {
          const last = i === approach.steps.length - 1;
          return (
            <li key={step.title}>
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className={`grid size-10 shrink-0 place-items-center rounded-full font-semibold text-paper ${last ? "bg-scrub" : "bg-navy"}`}>
                  {i + 1}
                </span>
                {!last && <span className="hidden h-0.5 flex-1 bg-line lg:block" />}
              </div>
              <h3 className="mt-4 text-[1.375rem] font-semibold leading-snug tracking-tight">
                <span className="sr-only">Step {i + 1}: </span>{step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-2">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
