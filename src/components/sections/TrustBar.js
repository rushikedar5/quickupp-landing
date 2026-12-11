import { Container } from "../ui/Section";
import Node from "../ui/Node";
import CountUp from "../motion/CountUp";
import { getContent } from "@/lib/content";

export default async function TrustBar() {
  const { trustStats } = await getContent();
  return (
    <section aria-label="Key facts" className="border-y border-carbon/8 bg-white py-14 md:py-16">
      <Container>
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-start lg:gap-y-0">
          {trustStats.map((s, i) => (
            <div key={s.label} className="contents">
              {i > 0 && (
                <div className="relative hidden h-20 w-px self-center bg-carbon/15 lg:mx-8 lg:block xl:mx-12" aria-hidden="true">
                  <Node className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
              )}
              <div data-reveal style={{ "--i": i }} className={`flex flex-col ${i % 2 ? "border-l border-carbon/10 pl-6 lg:border-0 lg:pl-0" : ""}`}>
                <dt className="order-2 mt-2 font-semibold">{s.label}</dt>
                <dd className="tnum order-1 text-[2.75rem] font-bold leading-none tracking-[-0.04em] md:text-[3.25rem]">
                  <CountUp value={s.value} />
                </dd>
                <dd className="order-3 mt-1 text-[0.875rem] text-carbon-3">{s.detail}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
