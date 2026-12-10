import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = {
  title: "Cookie Policy",
  description: "How Quickupp Softech uses cookies, Google Ads conversion tracking and consent choices.",
  alternates: { canonical: "/cookie-policy" },
};

export default function Page() {
  return <LegalPage title="Cookie Policy" doc={legal.cookies} path="/cookie-policy" />;
}
