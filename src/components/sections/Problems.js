import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";
import { problems } from "@/content/site";

export default function Problems() {
  return (
    <Section aria-labelledby="problems-title">
      <div className="grid gap-12 lg:grid-cols-[460px_1fr] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <h2 id="problems-title" className="text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem]">{problems.title}</h2>
          <p className="text-lg leading-relaxed text-ink-2">{problems.lead}</p>
          <p className="border-l-4 border-marigold pl-5 font-display text-[1.375rem] font-semibold leading-snug">{problems.statement}</p>
          <ButtonLink href="#audit">{problems.cta}</ButtonLink>
        </div>
        <ul className="border-t border-line">
          {problems.items.map((item) => (
            <li key={item} className="flex items-center gap-4 border-b border-line py-5 text-lg">
              <Icon name="alert" className="shrink-0 text-[#e0a22a]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
