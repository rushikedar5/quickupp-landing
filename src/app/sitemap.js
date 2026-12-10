const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.quickuppsoftech.com";

export default function sitemap() {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/cookie-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
