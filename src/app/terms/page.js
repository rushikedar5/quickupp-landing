import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms governing use of the Quickupp Softech website, landing pages and enquiry forms.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage title="Terms and Conditions" doc={legal.terms} path="/terms" />;
}
