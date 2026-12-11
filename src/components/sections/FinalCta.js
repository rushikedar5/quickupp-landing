import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import AuditBadge from "../ui/AuditBadge";
import { getContent } from "@/lib/content";

export default async function FinalCta() {
  const { finalCta } = await getContent();
  return (
    <section aria-labelledby="final-title" className="bg-white pb-20 md:pb-28">
      <Container>
        <div data-reveal className="relative rounded-[28px] rounded-tr-[96px] bg-lime px-7 py-12 text-forest-deep sm:px-12 md:py-16 lg:px-16">
          <h2 id="final-title" className="max-w-[18ch] text-[2.25rem] font-bold leading-[1.04] tracking-[-0.035em] md:text-[3.5rem]">{finalCta.title}</h2>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-forest-deep/80">{finalCta.lead}</p>
          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <ButtonLink href="#audit">{finalCta.cta}</ButtonLink>
            <p className="text-[0.9375rem] font-semibold">{finalCta.proof.join(" · ")}</p>
          </div>
          <AuditBadge id="final-badge" size={148} className="absolute right-10 top-10 hidden lg:block" />
        </div>
      </Container>
    </section>
  );
}
