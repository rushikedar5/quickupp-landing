import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { getContent } from "@/lib/content";

export const metadata = { title: "Page not found", robots: { index: false } };

// Shown for any unknown URL: the site's own frame, and a way straight back to the main page and the audit form.
export default async function NotFound() {
  const { primaryCta } = await getContent();
  return (
    <>
      <Header overHero />
      <main id="main">
        <section id="home" className="on-forest relative isolate overflow-hidden bg-forest-deep text-white">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_90%_0%,rgb(197_242_29/0.08),transparent_60%)]" />
          <Container className="py-24 md:py-32">
            <p className="tnum text-[5rem] font-bold leading-none tracking-[-0.04em] text-lime md:text-[7rem]">404</p>
            <h1 className="mt-6 max-w-[18ch] text-[2.25rem] font-bold leading-[1.08] tracking-[-0.035em] md:text-[3rem]">This page isn’t here</h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-forest-ink">
              The link may be old or mistyped. Everything about our healthcare marketing is on the main page.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/" variant="onDark">Go to the main page</ButtonLink>
              <ButtonLink href="/#audit" variant="ghostLight" arrow={false} className="hover:bg-white/10">
                {primaryCta}
              </ButtonLink>
            </div>
          </Container>
          <div aria-hidden="true" className="hatch absolute inset-x-0 bottom-0 h-7" />
        </section>
      </main>
      <Footer />
    </>
  );
}
