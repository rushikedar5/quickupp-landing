import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section, SectionTitle } from "../ui/Section";
import { getContent } from "@/lib/content";

// Native <details>/<summary>: keyboard accessible and works without JavaScript.
export default async function Faq() {
  const { faqs, secondaryCta } = await getContent();
  return (
    <Section id="faqs" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-7 lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id="faq-title">Frequently asked questions</SectionTitle>
          <ButtonLink href="#audit" variant="secondary">{secondaryCta}</ButtonLink>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}
              className="group rounded-[18px] bg-ground px-6 transition-colors duration-300 not-open:hover:bg-[#e9ebe6] open:bg-forest open:text-white md:px-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] md:text-[1.1875rem]">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-carbon transition-transform duration-300 group-hover:scale-110 group-open:bg-lime group-open:text-forest-deep">
                  <Icon name="plus" size={16} strokeWidth={2} className="faq-icon-plus" />
                  <Icon name="minus" size={16} strokeWidth={2} className="faq-icon-minus" />
                </span>
              </summary>
              <p className="-mt-1 max-w-2xl pb-6 pr-10 leading-relaxed text-forest-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
