import Link from "next/link";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import { Container } from "./ui/Section";
import LegalToc from "./LegalToc";
import { getContent } from "@/lib/content";

const pages = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms", label: "Terms and conditions" },
  { href: "/cookie-policy", label: "Cookie policy" },
];

const slug = (s) =>
  s
    .replace(/&[a-z]+;/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Give every <h2> an id and collect them for the "On this page" list.
function withAnchors(html) {
  const toc = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_, inner) => {
    const text = inner.replace(/<[^>]+>/g, "");
    const id = slug(text);
    const m = /^(\d+)\.\s*(.*)$/.exec(text);
    toc.push({ id, num: m?.[1], label: m ? m[2] : text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

// Shared layout for Privacy Policy, Terms and Cookie Policy.
// `doc.html` comes from src/content/legal.js, generated from the task document (trusted, static content).
export default async function LegalPage({ title, doc, path }) {
  const { company } = await getContent();
  const { html, toc } = withAnchors(doc.html);
  return (
    <>
      <Header />
      <main id="main">
        <section className="border-b border-carbon/8 bg-ground">
          <Container className="pb-14 pt-12 md:pb-20 md:pt-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.875rem] text-carbon-3">
              <Link href="/" className="transition-colors hover:text-carbon">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Legal</span>
            </nav>
            <h1 className="mt-6 max-w-[18ch] text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] md:text-[3.75rem]">{title}</h1>
            <dl className="mt-7 flex flex-wrap gap-2 text-[0.8125rem]">
              {[
                ["Effective", doc.effectiveDate],
                ["Last updated", doc.lastUpdated],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-1.5 rounded-full bg-white px-3.5 py-1.5">
                  <dt className="text-carbon-3">{k}</dt>
                  <dd className="tnum font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
            <p className="text-[0.8125rem] font-semibold text-carbon-3">On this page</p>
            <LegalToc toc={toc} />

            <div className="mt-10 hidden border-t border-rule pt-6 lg:block">
              <p className="text-[0.8125rem] font-semibold text-carbon-3">Other policies</p>
              <ul className="mt-3 space-y-2 text-[0.875rem]">
                {pages
                  .filter((p) => p.href !== path)
                  .map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest">
                        {p.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>

          <div className="min-w-0 max-w-[44rem]">
            <div className="legal" dangerouslySetInnerHTML={{ __html: html }} />

            <div className="mt-16 flex flex-col gap-4 rounded-[22px] bg-forest p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-[1.125rem] font-bold tracking-[-0.02em]">Questions about this policy?</p>
                <p className="mt-1 text-[0.9375rem] text-forest-ink">Write to us and we’ll get back to you.</p>
              </div>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center justify-center rounded-full bg-lime px-5 py-3 text-[0.9375rem] font-semibold text-forest-deep transition-colors hover:bg-lime-deep"
              >
                {company.email}
              </a>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
