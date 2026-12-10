# Quickupp Softech: Healthcare Landing Page

A lead-generation landing page for Quickupp Softech's healthcare digital marketing service, built from the task document (12 landing sections, Privacy Policy, Terms and Conditions, Cookie Policy).

**Stack:** Next.js 16 (App Router) · React 19 · MongoDB + Mongoose · Tailwind CSS 4 · React Hook Form + Zod · Google Tag Manager

The design follows the Figma file *Quickupp Healthcare Landing Page* (same colours, type, components and layout).

---

## Quick start

```bash
npm install
cp .env.example .env.local     # then fill in the values (see below)
npm run dev                    # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Admin dashboard: **http://localhost:3000/admin** (password = `ADMIN_PASSWORD` from `.env.local`).

### Environment variables

| Variable | Required | What it is |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string. A free MongoDB Atlas cluster works. |
| `ADMIN_PASSWORD` | Yes | Password for `/admin`. |
| `ADMIN_SESSION_SECRET` | Yes | Random string, 32+ characters (`openssl rand -base64 32`). Signs the admin session cookie. |
| `NEXT_PUBLIC_GTM_ID` | From Quickupp | Google Tag Manager container ID (`GTM-XXXXXXX`). Empty = GTM off. |
| `CRM_WEBHOOK_URL` | From Quickupp | CRM webhook URL. Empty = leads are saved in MongoDB only. |
| `CRM_API_KEY` | Optional | Sent as `Authorization: Bearer …` to the CRM webhook. |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Public URL, used for SEO tags and the sitemap. |

---

## How the document's technical instruction is handled

> *"Connect this form to your CRM and Google Ads conversion tracking before publishing."*

### 1. CRM connection

```
Lead form ──► POST /api/leads ──► validate (Zod) ──► save to MongoDB ──► respond 201
                                                                  └──► after(): forward to CRM webhook
```

* The lead is **always saved to MongoDB first**, so nothing is lost if the CRM is down.
* Forwarding runs with Next.js `after()`, **after** the response is sent, so the visitor never waits on the CRM.
* Each lead records `crm.synced` / `crm.error`. Failed syncs show in `/admin` with a **Retry sync** button.
* It's a generic JSON webhook, so it works with Zoho (via Zoho Flow), HubSpot, LeadSquared, Salesforce, Zapier or Make. Connecting a CRM is a `.env` change, not a code change. Payload shape: see `src/lib/crm.js`.

### 2. Google Ads conversion tracking

1. **Attribution:** when a visitor lands from an ad (`?gclid=…&utm_campaign=…`), `src/lib/tracking.js` stores those values for the session and they're saved with the lead. The `gclid` lets Quickupp later upload *offline conversions* (leads that became appointments) back to Google Ads.
2. **Conversion event:** after the API confirms the lead was saved (never on button click), the page pushes this to the dataLayer:
   ```js
   { event: "generate_lead", lead_id, clinic_type, budget_range, interested_in }
   ```
   No name or phone number is sent to Google.
3. **Set up in GTM (no code changes):**
   * Trigger → *Custom Event*, event name `generate_lead`
   * Tag → *Google Ads Conversion Tracking* (Conversion ID + Label from Google Ads → Goals → Conversions), fired by that trigger
   * Tag → *Conversion Linker* on all pages
   * Optional: GA4 event tag on the same trigger
4. **Test:** GTM Preview / Tag Assistant → submit a test lead → confirm `generate_lead` fires the Ads tag.

### 3. Consent (from the document's Cookie Policy)

* **Google Consent Mode v2** defaults are set in `<head>` *before* GTM loads: analytics and advertising storage are `denied` until the visitor chooses.
* Cookie banner: **Accept all / Reject non-essential / Customize** (analytics and advertising separately).
* "Cookie settings" in the footer reopens it at any time.

---

## Project structure

```
src/
├── app/
│   ├── page.js                    Landing page (12 sections) + FAQ & business structured data
│   ├── layout.js                  Fonts, SEO metadata, Consent Mode, GTM, cookie banner
│   ├── privacy-policy/ terms/ cookie-policy/   Legal pages (text from the document)
│   ├── admin/                     Lead dashboard (password-protected) + login
│   ├── api/leads/route.js         POST (public form) · GET (admin list / CSV export)
│   ├── api/leads/[id]/route.js    PATCH (admin: status, retry CRM sync)
│   ├── api/admin/session/route.js POST login · DELETE logout
│   └── robots.js · sitemap.js
├── components/
│   ├── ui/                        Button, Icon, Section (match the Figma components)
│   ├── sections/                  One file per landing section, LeadForm, Header, Footer
│   ├── admin/                     Dashboard client components
│   ├── CookieConsent.js · AttributionCapture.js · LegalPage.js
├── content/
│   ├── site.js                    All landing copy (edit text here, not in components)
│   └── legal.js                   Legal pages, generated from the task document
└── lib/
    ├── leadSchema.js              Zod schema shared by the form AND the API
    ├── models/Lead.js             Mongoose model
    ├── db.js                      Cached MongoDB connection
    ├── crm.js · leadService.js    CRM webhook, sync, CSV export
    ├── tracking.js · consent.js   gclid/UTM capture, conversion event, Consent Mode
    ├── rateLimit.js               Per-IP rate limiting
    └── auth.js                    Admin password check + signed session cookie
```

## Security and quality

* **Validation twice:** the same Zod schema runs in the browser (instant feedback) and in the API (can't be bypassed).
* **Spam:** hidden honeypot field (bots get a fake success, nothing saved) + rate limit of 5 submissions per IP per 10 minutes.
* **Admin:** constant-time password check, HMAC-signed httpOnly session cookie (8 h), login rate-limited, `/admin` and `/api` excluded from search engines.
* **CSV export** neutralises spreadsheet formula injection.
* **Healthcare data:** the form collects business contact details only. A note asks visitors not to include patient information, and nothing personal is sent to ad platforms. Both match the Privacy Policy.
* **Accessibility:** semantic landmarks, skip link, labelled fields with linked error messages, focus moves to the first error, keyboard-friendly FAQ (`<details>`), visible focus rings, reduced motion respected.
* **Performance:** landing and legal pages are fully static (prerendered). Fonts are self-hosted via Fontsource (no third-party font requests).
* **SEO:** title/description/Open Graph, canonical URLs, FAQ + business JSON-LD, sitemap, robots.

## Deploying

1. Create a free **MongoDB Atlas** cluster → copy the connection string. Under *Network Access*, allow your host.
2. Push to GitHub → import into **Vercel** → add the environment variables → deploy.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain.

> **Rate limiting on serverless:** the built-in limiter is in memory, per instance. For high traffic on Vercel, swap `src/lib/rateLimit.js` for a shared store (e.g. Upstash Redis). The interface stays the same.

## Needed from Quickupp before going live

| Item | Status |
|---|---|
| Google Tag Manager container ID | Placeholder |
| Google Ads Conversion ID + Label (configured inside GTM) | Placeholder |
| CRM name and webhook URL / API key | Placeholder |
| Client logos (grayscale, 10 slots in the Clients section) | Placeholder boxes |
| Confirm PIN code: document says "4110587" (7 digits) | Shown as given |
| Second phone number in Terms ("+91 9975683395 / +91") is incomplete | Shown as given |
| Privacy Policy section 12 is cut off mid-sentence in the document | Shown as given |
