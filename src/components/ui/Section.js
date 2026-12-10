export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ id, tone = "paper", className = "", children, ...rest }) {
  const tones = { paper: "bg-paper", mist: "bg-mist", navy: "bg-navy text-paper", scrub: "bg-scrub-deep text-paper" };
  return (
    <section id={id} className={`${tones[tone]} py-20 md:py-28 ${className}`} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({ title, lead, id, className = "", dark = false }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className={`text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem] ${dark ? "text-paper" : "text-ink"}`}>
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-line" : "text-ink-2"}`}>{lead}</p>}
    </div>
  );
}
