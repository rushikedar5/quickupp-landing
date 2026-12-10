import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import Icon from "../ui/Icon";
import { exampleJourney, hero, primaryCta, secondaryCta } from "@/content/site";

// Status reads by shape as well as word: open ring, ring with bar, filled disc with tick.
export function StatusMark({ status }) {
  if (status === "booked")
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
        <circle cx="7" cy="7" r="6.5" fill="var(--color-forest)" />
        <path d="m4.2 7.2 1.9 1.9 3.8-4" stroke="var(--color-lime)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {status === "called" && <path d="M4.2 7h5.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  );
}

const card = "rounded-[22px] bg-white shadow-[0_1px_2px_rgb(21_32_27/0.06),0_16px_32px_-20px_rgb(21_32_27/0.25)]";

// Step number + time: the thread that reads the four tiles as one story.
function Beat({ step, when, tone = "light" }) {
  const chip = { light: "bg-ground text-carbon", lime: "bg-forest-deep text-lime", forest: "bg-lime text-forest-deep" }[tone];
  const time = { light: "text-carbon-3", lime: "text-forest-deep/75", forest: "text-forest-ink" }[tone];
  return (
    <p className="flex items-center gap-2.5 text-[0.75rem] font-semibold">
      <span className={`tnum rounded-full px-2 py-0.5 text-[0.6875rem] font-bold ${chip}`}>{step}</span>
      <span className={`tnum ${time}`}>{when}</span>
    </p>
  );
}

// 01: the patient searches and taps the ad. The ad is a generic example, not a client.
function SearchTile({ className = "" }) {
  const s = exampleJourney.search;
  return (
    <div className={`beat flex-col ${className} ${card} rounded-tl-[64px] p-5 sm:p-6`} style={{ "--d": "100ms" }}>
      <div className="sm:pl-8">
        <Beat step={s.step} when={s.when} />
      </div>
      <p className="mt-2 text-[0.8125rem] leading-snug text-carbon-2 sm:pl-8">{s.caption}</p>
      <div className="mt-3 flex items-center gap-2.5 rounded-full border border-carbon/12 px-3.5 py-2 text-[0.8125rem] text-carbon">
        <Icon name="search" size={15} strokeWidth={1.8} className="shrink-0 text-carbon-3" />
        <span className="truncate">{exampleJourney.query}</span>
      </div>
      <div className="mt-4">
        <p className="text-[0.6875rem] font-bold text-carbon">Sponsored</p>
        <p className="mt-1 text-[0.9375rem] font-semibold leading-snug text-[#1a4fa3]">{s.adTitle}</p>
        <p className="mt-1.5 hidden text-[0.75rem] leading-relaxed text-carbon-2 sm:block">{s.adText}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {s.actions.map((l, i) => (
            <li
              key={l}
              className={`relative rounded-full px-2.5 py-1 text-[0.6875rem] font-medium ${
                i === 0 ? "tap bg-[#1a4fa3] text-white" : "border border-carbon/12 text-[#1a4fa3]"
              }`}
            >
              {l}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 border-t border-rule pt-3 text-[0.6875rem] text-carbon-3 sm:mt-auto sm:text-right">Example ad</p>
    </div>
  );
}

// 02: the enquiry lands, instantly.
function CaptureTile({ className = "" }) {
  const c = exampleJourney.capture;
  return (
    <div className={`beat flex flex-col justify-between gap-3 rounded-[22px] rounded-tr-[56px] bg-lime p-5 text-forest-deep ${className}`} style={{ "--d": "350ms" }}>
      <Beat step={c.step} when={c.when} tone="lime" />
      <div>
        <p className="text-[1.125rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.1875rem]">{c.title}</p>
        <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-white/70 px-3 py-2.5">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-forest text-lime">
            <Icon name="phone" size={12} strokeWidth={2} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[0.8125rem] font-bold">{c.alert}</span>
            <span className="block truncate text-[0.6875rem] text-forest-deep/75">{c.alertMeta}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

// 03: the same enquiry, followed to a visit. A timeline, not a list of strangers.
function RecordTile({ className = "" }) {
  const r = exampleJourney.record;
  return (
    <figure className={`beat flex flex-col ${card} p-5 sm:p-6 ${className}`} style={{ "--d": "600ms" }} aria-labelledby="record-title">
      <Beat step={r.step} when="Tue to Sat" />
      <figcaption className="mt-2 border-b border-rule pb-3">
        <span id="record-title" className="block text-[0.9375rem] font-bold">{r.title}</span>
        <span className="mt-1 block text-[0.75rem] leading-snug text-carbon-3">
          From {r.source}: “{exampleJourney.query}”
        </span>
      </figcaption>
      <ol className="relative mt-2 sm:mb-3">
        <span aria-hidden="true" className="absolute bottom-3 left-[6.5px] top-2 w-px bg-rule" />
        {r.events.map((e, i) => {
          const done = e.status === "booked";
          return (
            <li
              key={e.when}
              className="beat relative grid grid-cols-[14px_minmax(0,1fr)] gap-x-3 py-1.5 sm:py-2"
              style={{ "--d": `${800 + i * 160}ms` }}
            >
              <span className={`relative mt-[3px] bg-white ${done ? "text-forest" : "text-carbon-3"}`}>
                <StatusMark status={e.status} />
              </span>
              <span>
                <span className="tnum block text-[0.6875rem] text-carbon-3">{e.when}</span>
                <span className={`block text-[0.8125rem] leading-snug sm:text-[0.875rem] ${done ? "font-bold text-forest" : "font-semibold"}`}>{e.what}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 border-t border-rule pt-3 text-[0.6875rem] text-carbon-3 sm:mt-auto">{r.note}</p>
    </figure>
  );
}

// 04: the payoff for the owner: attribution.
function ReportTile({ className = "" }) {
  const p = exampleJourney.report;
  return (
    <div className={`beat flex flex-col justify-between gap-3 rounded-[22px] rounded-bl-[56px] bg-forest p-5 text-white ${className}`} style={{ "--d": "1700ms" }}>
      <Beat step={p.step} when={p.when} tone="forest" />
      <div>
        <p className="text-[1.125rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.1875rem]">{p.title}</p>
        <ol className="mt-3 flex items-center gap-1 whitespace-nowrap text-[0.6875rem] font-semibold text-lime sm:text-[0.75rem] lg:text-[0.6875rem] xl:text-[0.75rem]">
          {p.path.map((x, i) => (
            <li key={x} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true" className="text-forest-ink">→</span>}
              {x}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Mosaic() {
  return (
    <div className="relative mx-auto grid w-full max-w-[38rem] grid-cols-2 gap-3 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-4 xl:mr-0">
      <p className="sr-only">An example of one patient enquiry, from a Google search to an attended consultation, in four steps.</p>
      <SearchTile className="col-span-2 flex sm:col-span-1 sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-10" />
      <CaptureTile className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" />
      <RecordTile className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-2" />
      <ReportTile className="col-span-2 sm:col-span-1 sm:col-start-1 sm:row-start-3" />
    </div>
  );
}

// Wraps each listed phrase of `text` with `render`; the copy itself stays untouched.
function emphasise(text, phrases, render) {
  const list = [].concat(phrases).filter(Boolean);
  if (!list.length) return text;
  const re = new RegExp(`(${list.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return text.split(re).map((part, i) => (list.includes(part) ? render(part, i) : part));
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-ground">
      <Container className="grid items-center gap-12 pb-24 pt-14 md:gap-14 md:pt-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-x-16 xl:gap-y-0 xl:pb-28 xl:pt-24">
        <div>
          <h1 id="hero-title" className="max-w-[16ch] text-[2.5rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[3.25rem] lg:text-[3.75rem]">
            {emphasise(hero.title, hero.titleHighlight, (t, i) => (
              <span key={i} className="box-decoration-clone bg-[linear-gradient(transparent_60%,var(--color-lime)_60%,var(--color-lime)_90%,transparent_90%)] px-1 -mx-1">
                {t}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-carbon-2 md:text-lg">
            {emphasise(hero.lead, hero.leadHighlights, (t, i) => (
              <strong key={i} className="font-semibold text-carbon">
                {t}
              </strong>
            ))}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href="#audit" className="w-full py-4 sm:w-auto xl:px-5! xl:text-[0.875rem]!">
              {primaryCta}
            </ButtonLink>
            <ButtonLink
              href="#audit"
              variant="secondary"
              arrow={false}
              className="w-full border-carbon/20 bg-transparent py-4 hover:bg-white sm:w-auto xl:px-5! xl:text-[0.875rem]!"
            >
              {secondaryCta}
            </ButtonLink>
          </div>

        </div>
        <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
          <Mosaic />
        </div>
        <p className="max-w-xl border-t xl:col-start-1 xl:row-start-2 xl:mt-10 xl:self-start border-carbon/10 pt-5 text-[0.875rem] leading-relaxed text-carbon-3">
            <span className="font-semibold text-carbon">Your {hero.positioning.toLowerCase()}: {hero.proof.map((p) => `${p.figure} ${p.label.toLowerCase()}`).join(", ")}.</span> {hero.trustLine}
          </p>
      </Container>
    </section>
  );
}
