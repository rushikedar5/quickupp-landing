import LegalPage from "@/components/LegalPage";
import { legal } from "@/content/legal";

export const metadata = {
  title: "Privacy Policy",
  description: "How Quickupp Softech collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPage title="Privacy Policy" doc={legal.privacy} path="/privacy-policy" />;
}
