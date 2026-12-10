import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";
import { finalCta } from "@/content/site";

export default function FinalCta() {
  return (
    <Section tone="scrub" aria-labelledby="final-title" className="!py-20 md:!py-24">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-20">
        <div className="max-w-3xl">
          <h2 id="final-title" className="text-3xl font-semibold leading-[1.1] tracking-tight text-paper md:text-[2.75rem]">{finalCta.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-mist">{finalCta.lead}</p>
          <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-8">
            {finalCta.proof.map((p) => (
              <li key={p} className="flex items-center gap-2.5 font-semibold text-paper">
                <Icon name="check" size={20} strokeWidth={2.4} className="text-marigold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <ButtonLink href="#audit" variant="onDark" className="shrink-0 self-start lg:self-center">{finalCta.cta}</ButtonLink>
      </div>
    </Section>
  );
}
