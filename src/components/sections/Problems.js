import { ButtonLink } from "../ui/Button";
import { Section, SectionTitle } from "../ui/Section";
import { problems } from "@/content/site";

function Cross() {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ground transition-[background-color,transform] duration-300 ease-[var(--ease-out-expo)] group-hover:rotate-90 group-hover:bg-lime" aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="m1.5 1.5 7 7m0-7-7 7" stroke="var(--color-carbon)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Problems() {
  return (
    <Section tone="ground" aria-labelledby="problems-title">
      {/* Question on the left (sticky on desktop), the problems on the right, the answer full width below */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id="problems-title">{problems.title}</SectionTitle>
          <p data-reveal style={{ "--i": 1 }} className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-carbon-2">{problems.lead}</p>
        </div>

        <ul className="grid gap-3 md:gap-4">
          {problems.items.map((item, i) => (
            <li
              key={item}
              data-reveal
              style={{ "--i": i }}
              className="group flex items-start gap-4 rounded-2xl bg-white px-5 py-5 text-[1.0625rem] font-medium leading-snug transition-shadow duration-300 hover:shadow-[0_14px_30px_-18px_rgb(21_32_27/0.35)] md:px-6"
            >
              <Cross />
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal className="mt-10 flex flex-col gap-6 rounded-[22px] bg-forest p-7 text-white sm:p-9 md:flex-row md:items-center md:justify-between md:gap-12 lg:p-12">
        <p className="max-w-2xl text-[1.375rem] font-semibold leading-snug tracking-[-0.02em] md:text-[1.625rem]">{problems.statement}</p>
        <ButtonLink href="#audit" variant="onDark" className="w-full shrink-0 justify-between md:w-auto">{problems.cta}</ButtonLink>
      </div>
    </Section>
  );
}
