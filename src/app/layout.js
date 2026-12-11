import { Suspense } from "react";
import "@fontsource-variable/manrope";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import { consentDefaultsScript } from "@/lib/consent";
import CookieConsent from "@/components/CookieConsent";
import AttributionCapture from "@/components/AttributionCapture";
import RouteScrollTop from "@/components/RouteScrollTop";
import AdminTabLock from "@/components/AdminTabLock";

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
  themeColor: "#1e3d33",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Google Consent Mode v2 defaults: must run before GTM loads */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />
      </head>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body>
        {children}
        {/* These read the URL, which only exists at request time; Suspense keeps every route prerenderable */}
        <Suspense fallback={null}>
          <RouteScrollTop />
          <AdminTabLock />
          <AttributionCapture />
          <CookieConsent />
        </Suspense>
      </body>
    </html>
  );
}
