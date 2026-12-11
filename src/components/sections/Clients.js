import { ButtonLink } from "../ui/Button";
import { Section, SectionTitle } from "../ui/Section";
import Node from "../ui/Node";
import Marquee from "../ui/Marquee";
import Image from "next/image";
import { getContent } from "@/lib/content";
import { getPublicClients } from "@/lib/clients";

export default async function Clients() {
  const { clients, primaryCta } = await getContent();
  // Managed from /admin/clients; falls back to the starter list if the database is unavailable
  const { items: logos } = await getPublicClients();
  return (
    <Section id="clients" tone="ground" aria-labelledby="clients-title">
      <div className="max-w-3xl">
        <SectionTitle id="clients-title">{clients.title}</SectionTitle>
        <p data-reveal style={{ "--i": 1 }} className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-carbon-2">
          {clients.lead}
        </p>
        <p className="mt-4 flex items-center gap-3 text-[0.9375rem] text-carbon-2">
          <Node />
          <span><strong className="font-semibold text-carbon">100+ hospitals and clinics.</strong> Trusted healthcare businesses we’ve partnered with.</span>
        </p>
      </div>

      <dl className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {clients.categories.map((c, i) => (
          <div
            key={c.title}
            data-reveal
            style={{ "--i": i }}
            className="group relative isolate overflow-hidden rounded-2xl bg-white p-6 transition-colors duration-300 hover:text-forest-deep"
          >
            {/* lime fill rises from the bottom on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[inherit] bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100"
            />
            <Node
              tone="lime"
              size={16}
              className="absolute right-5 top-5 scale-50 opacity-0 transition-[opacity,transform] delay-100 duration-300 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100"
            />
            <dt className="text-[1.125rem] font-bold tracking-[-0.02em]">{c.title}</dt>
            <dd className="mt-1 text-[0.9375rem] text-carbon-2 transition-colors duration-300 group-hover:text-forest-deep/80">{c.text}</dd>
          </div>
        ))}
      </dl>

      {/* Client logos are managed at /admin/clients. Hidden when the admin has no clients shown. */}
      {logos.length > 0 && (
      <Marquee
        label="Client logos"
        items={logos}
        renderItem={(l) => (
          <span className="group flex items-center gap-3 text-carbon-3 transition-colors duration-300 hover:text-carbon">
            <Image
              src={l.src}
              alt=""
              width={96}
              height={96}
              unoptimized={l.src.startsWith("/api/")}
              className="h-10 w-auto object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:h-11"
            />
            <span className="text-[1.0625rem] font-bold tracking-[-0.02em] md:text-[1.1875rem]">{l.name}</span>
          </span>
        )}
        className="mt-3 rounded-2xl bg-white py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:py-8"
        />
      )}

      <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[1.375rem] font-bold leading-tight tracking-[-0.02em] md:text-[1.625rem]">{clients.nextPartner}</p>
        <ButtonLink href="#audit">{primaryCta}</ButtonLink>
      </div>
    </Section>
  );
}
