import Link from "next/link";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import { Container } from "./ui/Section";

// Shared layout for Privacy Policy, Terms and Cookie Policy.
// `html` comes from src/content/legal.js, generated from the task document (trusted, static content).
export default function LegalPage({ title, doc }) {
  return (
    <>
      <Header />
      <main id="main" className="py-16 md:py-24">
        <Container className="max-w-3xl">
          <Link href="/" className="text-sm font-semibold text-scrub-deep underline underline-offset-2">Back to home</Link>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-ink-2">
            Effective date: {doc.effectiveDate}. Last updated: {doc.lastUpdated}.
          </p>
          <div className="legal mt-8" dangerouslySetInnerHTML={{ __html: doc.html }} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
