# Walkthrough notes for the CEO presentation

## 1. The 30-second summary

"I built the healthcare landing page from your content document as a full-stack Next.js app with MongoDB. Its job is to turn Google Ads clicks into qualified hospital leads. Every lead is saved, forwarded to your CRM, counted as a Google Ads conversion, and traceable back to the exact campaign that produced it."

## 2. Demo order (about 5 minutes)

1. **Open the page with an ad link**, e.g. `/?gclid=test123&utm_source=google&utm_campaign=ivf-pune`. Point out the cookie banner: tracking stays off until the visitor agrees (from your Cookie Policy).
2. **Scroll the page.** The hero shows one patient's journey from Google search to booked appointment, which is exactly what you sell. A CTA after each section means no one has to scroll back up.
3. **Submit the form empty** to show the field errors. Then fill it in properly and submit.
4. **Open DevTools → Console → type `dataLayer`.** Show the `generate_lead` event. That's what Google Ads counts.
5. **Open `/admin`.** The lead is there with its source campaign and "Google Ads click" tag. Change its status to *Contacted*. Export CSV.
6. **Show the phone view.** Sticky "Call us / Get free audit" bar, because most ad clicks are on mobile.

## 3. Business points to make

* **Lead quality:** clinic type and budget questions qualify leads before sales calls them.
* **No lost leads:** saved to the database first, then the CRM. If the CRM is down, the admin can retry.
* **Accurate ad data:** a conversion is counted only when the lead is actually saved, not on button click. So Google optimises toward real enquiries.
* **Appointments, not just form fills:** because the `gclid` is stored, leads that become appointments can be uploaded back to Google Ads as offline conversions. That matches your own FAQ about tracking enquiries to appointments.
* **Compliance:** Consent Mode v2, a cookie banner, no patient data collected, and no personal data sent to ad platforms. All of this matches your Privacy and Cookie policies.
* **Easy to hand over:** all text lives in one content file. Connecting the CRM or GTM is a settings change, not a code change.

## 4. Gaps I found in the document (shows attention to detail)

* PIN code "4110587" has 7 digits. Indian PIN codes have 6.
* The second contact number in the Terms is incomplete ("+91 9975683395 / +91").
* Privacy Policy section 12 (Children's Privacy) is cut off mid-sentence.
* Hero stats repeated the trust bar right below them, so I kept them in one place.
* The form's "Hospital / Clinic Type" dropdown listed only one option. I filled it in from the "Who we work with" section.
* No client logos were provided, so there are placeholders in the logo grid the document recommends.

## 5. Likely technical questions

**"Why Next.js and not plain MERN with Express?"**
Next.js API routes do Express's job inside the same project, so there's one codebase and one deployment. For a landing page, pages are pre-rendered to static HTML, which is faster and better for SEO than a client-only React app. It's still MongoDB + React + Node. If you prefer a separate Express API, the handlers in `src/app/api` map one-to-one onto Express routes.

**"How do you stop spam?"**
A hidden honeypot field (bots fill it in, get a fake success, nothing is saved) and a per-IP rate limit of 5 submissions per 10 minutes. Validation also runs on the server, so the API can't be abused directly.

**"Why validate twice?"**
Client-side validation is for user experience. Server-side validation is for security. I use one Zod schema for both, so the rules can't drift apart.

**"Why `after()` for the CRM?"**
The visitor gets the success message immediately, and the CRM call happens after the response is sent. A slow or failing CRM never blocks or loses a lead.

**"How is the admin protected?"**
A password from environment variables, compared in constant time, plus an HMAC-signed httpOnly cookie that expires after 8 hours. Login attempts are rate-limited. `/admin` is excluded from search engines.

**"What would you add next?"**
WhatsApp/email alerts to sales on new leads, offline conversion upload to Google Ads, A/B testing of headlines, real client logos and testimonials, and a Redis-backed rate limiter for scale.
