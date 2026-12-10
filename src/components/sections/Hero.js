import Icon from "../ui/Icon";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import { hero, primaryCta, secondaryCta } from "@/content/site";

// The patient journey card: shows the service working, from Google search to booked appointment.
function JourneyStep({ label, time, children, highlight = false }) {
  return (
    <li className={`rounded-2xl px-5 py-4 ${highlight ? "bg-marigold" : "bg-paper"}`}>
      <div className="mb-2.5 flex items-baseline justify-between gap-4 text-sm">
        <span className={`font-medium ${highlight ? "text-ink" : "text-scrub-deep"}`}>{label}</span>
        <span className={highlight ? "text-ink" : "text-ink-2"}>{time}</span>
      </div>
      {children}
    </li>
  );
}

function PatientJourney() {
  return (
    <figure className="rounded-3xl bg-navy p-6 sm:p-8" aria-label="Example: how one patient finds and books with a hospital">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-semibold text-paper">One patient’s path to your front desk</span>
        <span className="text-sm text-marigold">Tracked end to end</span>
      </figcaption>
      <ol className="space-y-3.5">
        <JourneyStep label="Searches on Google" time="9:41 am">
          <div className="flex items-center gap-2.5 rounded-full border-[1.5px] border-line px-3.5 py-2.5 text-ink">
            <Icon name="search" size={18} className="text-ink-2" />
            best ivf centre near me pune
          </div>
        </JourneyStep>
        <JourneyStep label="Sees your ad" time="9:41 am">
          <p className="text-sm text-ink-2">Sponsored</p>
          <p className="mt-1 font-semibold text-ink">Sunrise Fertility Centre – IVF consultations in Pune</p>
          <p className="mt-1 text-sm text-ink-2">Book a consultation with senior fertility specialists. Weekend slots available.</p>
        </JourneyStep>
        <JourneyStep label="Sends an enquiry" time="9:44 am">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold text-ink">Priya S. – IVF consultation, prefers Saturday</p>
            <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-sm text-scrub-deep">Logged in CRM</span>
          </div>
        </JourneyStep>
        <JourneyStep label="Appointment booked" time="10:02 am" highlight>
          <p className="flex items-center gap-2.5 font-semibold text-ink">
            <span className="grid size-[22px] place-items-center rounded-full bg-ink text-marigold">
              <Icon name="check" size={14} strokeWidth={3} />
            </span>
            Saturday, 10:30 am with Dr. Mehta
          </p>
        </JourneyStep>
      </ol>
    </figure>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-12 md:pb-24 md:pt-20">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_520px] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-mist py-1.5 pl-3 pr-3.5 text-sm font-medium text-scrub-deep">
            <span className="size-2 rounded-full bg-marigold" aria-hidden="true" />
            {hero.positioning}
          </p>
          <h1 id="hero-title" className="mt-7 text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.875rem]">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-[36rem] text-lg leading-relaxed text-ink-2 md:text-[1.1875rem]">{hero.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#audit">{primaryCta}</ButtonLink>
            <ButtonLink href="#audit" variant="secondary">{secondaryCta}</ButtonLink>
          </div>
          <p className="mt-7 text-sm text-ink-2">{hero.trustLine}</p>
        </div>
        <PatientJourney />
      </Container>
    </section>
  );
}
