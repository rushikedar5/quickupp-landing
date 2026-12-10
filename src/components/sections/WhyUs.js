import { Section } from "../ui/Section";
import { whyUs } from "@/content/site";

export default function WhyUs() {
  return (
    <Section tone="navy" aria-labelledby="why-title">
      <div className="grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
        <div>
          <p className="font-semibold text-marigold">{whyUs.kicker}</p>
          <h2 id="why-title" className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-paper md:text-[2.75rem]">{whyUs.title}</h2>
        </div>
        <ul className="grid gap-10 sm:grid-cols-2">
          {whyUs.items.map((item) => (
            <li key={item.title} className="border-l-[3px] border-scrub pl-5">
              <h3 className="text-[1.375rem] font-semibold leading-snug tracking-tight text-paper">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-line">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
