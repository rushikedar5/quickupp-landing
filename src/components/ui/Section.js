import Image from "next/image";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

const tones = {
  white: "bg-white text-carbon",
  ground: "bg-ground text-carbon",
  forest: "on-forest bg-forest text-white",
};

// Forest bands carry a hatched strip on their top and bottom edge, as in the reference.
// `bg` (optional) lays a decorative photo under the band: desaturated into the forest colour at
// low opacity, then faded towards the top, bottom and left edges so the hatch strips and headings stay clean.
export function Section({ id, tone = "white", className = "", inner = "", bg, children, ...rest }) {
  const forest = tone === "forest";
  return (
    <section id={id} className={`relative isolate ${bg ? "overflow-hidden" : ""} ${tones[tone]} ${forest ? "py-24 md:py-32" : "py-20 md:py-28"} ${className}`} {...rest}>
      {bg && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={bg.src} alt="" fill sizes="100vw" placeholder="blur" className="object-cover mix-blend-luminosity" style={{ opacity: bg.opacity ?? 0.2 }} />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-forest)_0%,transparent_22%,transparent_70%,var(--color-forest)_100%)]" />
          {/* Headings sit on the left, so the photo fades out there */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-forest)_0%,rgb(30_61_51/0.7)_35%,transparent_65%)]" />
        </div>
      )}
      {forest && <div className="hatch absolute inset-x-0 top-0 h-7" aria-hidden="true" />}
      <Container className={inner}>{children}</Container>
      {forest && <div className="hatch absolute inset-x-0 bottom-0 h-7" aria-hidden="true" />}
    </section>
  );
}

export function SectionTitle({ id, children, className = "" }) {
  return (
    <h2 id={id} data-reveal className={`text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[2.875rem] ${className}`}>
      {children}
    </h2>
  );
}

export function SectionHeader({ title, lead, id, className = "", leadClass = "text-carbon-2" }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <SectionTitle id={id}>{title}</SectionTitle>
      {lead && (
        <p data-reveal style={{ "--i": 1 }} className={`mt-5 max-w-xl text-[1.0625rem] leading-relaxed ${leadClass}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
