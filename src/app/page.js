import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Problems from "@/components/sections/Problems";
import Solutions from "@/components/sections/Solutions";
import Specialities from "@/components/sections/Specialities";
import Approach from "@/components/sections/Approach";
import WhyUs from "@/components/sections/WhyUs";
import Clients from "@/components/sections/Clients";
import LeadSection from "@/components/sections/LeadSection";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import RevealObserver from "@/components/motion/RevealObserver";
import { getContent } from "@/lib/content";

// Structured data: lets Google show the FAQs and business details in search results
const structuredData = ({ company, faqs }) => [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.legalName,
    url: company.website,
    email: company.email,
    telephone: company.phone,
    address: { "@type": "PostalAddress", streetAddress: "Office 411, Suratwala Mark Plazzo, Hinjewadi Phase 1", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
    areaServed: "IN",
    description: "Healthcare digital marketing: Google Ads, SEO, websites, CRM and enquiry tracking for hospitals and clinics.",
  },
];

export default async function Home() {
  const jsonLd = structuredData(await getContent());
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header overHero />
      <main id="main">
        <Hero />
        <TrustBar />
        <Problems />
        <Solutions />
        <Specialities />
        <Approach />
        <WhyUs />
        <Clients />
        <LeadSection />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
