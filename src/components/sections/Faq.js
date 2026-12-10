import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";
import { faqs, secondaryCta } from "@/content/site";

// Native <details>/<summary>: keyboard accessible and works without JavaScript.
// The shared `name` makes it an exclusive accordion (opening one closes the others).
export default function Faq() {
  return (
    <Section id="faqs" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
        <div className="flex flex-col items-start gap-5">
          <h2 id="faq-title" className="text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem]">Frequently asked questions</h2>
          <p className="leading-relaxed text-ink-2">Can’t find what you need? Our healthcare growth team will answer it on a call.</p>
          <ButtonLink href="#audit" variant="secondary">{secondaryCta}</ButtonLink>
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[1.25rem] font-semibold leading-snug tracking-tight md:text-[1.375rem]">
                {f.q}
                <Icon name="plus" className="faq-icon-plus shrink-0" />
                <Icon name="minus" className="faq-icon-minus shrink-0" />
              </summary>
              <p className="-mt-2 pb-6 pr-10 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
