import Image from "next/image";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Section";
import Icon from "../ui/Icon";
import { exampleJourney, hero, primaryCta, secondaryCta } from "@/content/site";
import { photos } from "@/content/photos";

// Right side of the hero: a real consultation photo, with two floating example cards that
// tell the story in brief: an enquiry arrives, and it becomes a booking.
function HeroVisual() {
  const c = exampleJourney.capture;
  const booked = exampleJourney.record.events.find((e) => e.status === "booked");
  return (
    <figure className="relative mx-auto w-full max-w-[36rem] lg:mr-0">
      <div className="beat tile-frame relative aspect-square overflow-hidden rounded-[28px] rounded-tr-[96px] bg-forest sm:aspect-[5/4] lg:aspect-[1/1.05] xl:aspect-[1/1.02]">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 640px) 36rem, 100vw"
          className="object-cover object-[72%_center]"
        />
      </div>

      {/* Enquiry arrives: overlaps the photo's top-left edge */}
      <div
        className="beat tile absolute -left-2 top-5 w-[13rem] rounded-2xl bg-lime p-3 text-forest-deep shadow-[0_18px_40px_-20px_rgb(22_46_39/0.6)] sm:-left-8 sm:top-10 sm:w-[18.5rem] sm:p-4"
        style={{ "--d": "450ms" }}
      >
        <p className="tnum text-[0.6875rem] font-semibold text-forest-deep/70">{c.when} · just now</p>
        <div className="mt-2 flex items-start gap-2.5">
          <span className="tile-ring grid size-8 shrink-0 place-items-center rounded-full bg-forest text-lime">
            <Icon name="phone" size={14} strokeWidth={2} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.8125rem] font-bold leading-snug sm:text-[0.875rem]">{c.alert}</span>
            <span className="mt-0.5 hidden text-[0.6875rem] text-forest-deep/75 sm:block">{c.alertMeta}</span>
          </span>
        </div>
      </div>

      {/* Becomes a booking: overlaps the bottom-right edge */}
      <div
        className="beat tile absolute -right-2 bottom-4 w-[13rem] rounded-2xl bg-white p-3 text-carbon shadow-[0_18px_40px_-20px_rgb(22_46_39/0.45)] sm:-right-6 sm:bottom-10 sm:w-[18.5rem] lg:-right-3 xl:-right-6 sm:p-4"
        style={{ "--d": "750ms" }}
      >
        <p className="tnum text-[0.6875rem] font-semibold text-carbon-3">{booked.when}</p>
        <div className="mt-2 flex items-start gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-lime">
            <Icon name="check" size={15} strokeWidth={2.4} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.8125rem] font-bold leading-snug text-forest sm:text-[0.875rem]">{booked.what}</span>
            <span className="mt-0.5 hidden text-[0.6875rem] text-carbon-3 sm:block">From {exampleJourney.record.source}: “{exampleJourney.query}”</span>
          </span>
        </div>
      </div>

      <figcaption className="mt-3 text-[0.6875rem] text-carbon-3 sm:text-right">{exampleJourney.record.note}</figcaption>
    </figure>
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
      <Container className="relative grid items-center gap-12 pb-24 pt-14 md:gap-14 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-0 lg:pb-28 lg:pt-24 xl:gap-x-16">
        <div>
          <h1 id="hero-title" className="max-w-[16ch] text-[2.5rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[3.25rem] lg:text-[3.125rem] xl:text-[3.75rem]">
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
            <ButtonLink href="#audit" className="w-full py-4 sm:w-auto lg:px-5! lg:text-[0.875rem]!">
              {primaryCta}
            </ButtonLink>
            <ButtonLink
              href="#audit"
              variant="secondary"
              arrow={false}
              className="w-full border-carbon/20 bg-transparent py-4 hover:bg-white sm:w-auto lg:px-5! lg:text-[0.875rem]!"
            >
              {secondaryCta}
            </ButtonLink>
          </div>

        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <HeroVisual />
        </div>
        <p className="max-w-xl border-t lg:col-start-1 lg:row-start-2 lg:mt-10 lg:self-start border-carbon/10 pt-5 text-[0.875rem] leading-relaxed text-carbon-3">
            <span className="font-semibold text-carbon">Your {hero.positioning.toLowerCase()}: {hero.proof.map((p) => `${p.figure} ${p.label.toLowerCase()}`).join(", ")}.</span> {hero.trustLine}
          </p>
      </Container>
    </section>
  );
}
