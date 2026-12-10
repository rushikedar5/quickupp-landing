import { Container } from "../ui/Section";
import { trustStats } from "@/content/site";

export default function TrustBar() {
  return (
    <section aria-label="Key facts" className="bg-mist py-12 md:py-14">
      <Container>
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {trustStats.map((s, i) => (
            <div key={s.label} className={`flex flex-col pr-4 ${i % 2 ? "border-l border-line pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}>
              <dt className="order-2 mt-2 font-semibold text-ink">{s.label}</dt>
              <dd className={`order-1 font-display text-5xl font-bold tracking-tight ${i === 3 ? "text-scrub" : "text-ink"}`}>{s.value}</dd>
              <dd className="order-3 mt-1 text-sm text-ink-2">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
