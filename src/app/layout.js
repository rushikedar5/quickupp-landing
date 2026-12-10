import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import { consentDefaultsScript } from "@/lib/consent";
import CookieConsent from "@/components/CookieConsent";
import AttributionCapture from "@/components/AttributionCapture";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.quickuppsoftech.com";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Healthcare Digital Marketing for Hospitals and Clinics | Quickupp Softech",
    template: "%s | Quickupp Softech",
  },
  description:
    "Google Ads, SEO and digital marketing for hospitals and clinics. Attract more qualified patient enquiries with Quickupp Softech. 5+ years, 100+ healthcare clients. Get a free growth audit.",
  keywords: ["healthcare digital marketing", "hospital marketing agency", "Google Ads for hospitals", "clinic SEO", "patient enquiries", "Pune"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Quickupp Softech",
    title: "Helping hospitals and clinics attract more qualified patient enquiries",
    description: "Strategic Google Ads, SEO and digital marketing for healthcare businesses. Get your free healthcare growth audit.",
  },
  alternates: { canonical: "/" },
};

export const viewport = {
  themeColor: "#10243B",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        {/* Google Consent Mode v2 defaults: must run before GTM loads */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />
      </head>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body>
        {children}
        <AttributionCapture />
        <CookieConsent />
      </body>
    </html>
  );
}
