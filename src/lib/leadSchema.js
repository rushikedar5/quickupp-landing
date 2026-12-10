import { z } from "zod";

// One schema, used in two places:
//   1. The browser (React Hook Form) for instant feedback.
//   2. The API route, so nobody can bypass validation by calling the API directly.

export const CLINIC_TYPES = [
  "Multi-speciality hospital",
  "Speciality hospital",
  "Dental clinic",
  "Dermatology clinic",
  "IVF and fertility centre",
  "Eye hospital",
  "Diagnostic centre",
  "Orthopaedic clinic",
  "Independent healthcare professional",
  "Other",
];

export const INTERESTS = [
  "Google Ads and patient enquiries",
  "SEO and Google visibility",
  "Complete digital marketing",
  "Website and landing pages",
  "Need expert consultation",
];

export const BUDGETS = ["Below ₹40,000", "₹40,000 – ₹75,000", "₹75,000 – ₹1,50,000", "₹1,50,000+"];

export const LEAD_STATUSES = ["new", "contacted", "qualified", "converted", "not-relevant"];

// Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9. Spaces and dashes allowed.
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

// Field limits, shared with the form inputs (minLength/maxLength) so the UI and schema never disagree.
// Minimums count letters only, so "A." or "  -" can't sneak past as a name or city.
export const LIMITS = {
  fullName: { min: 3, max: 50 },
  city: { min: 2, max: 50 },
  phone: 10,
};

const letterCount = (v) => (v.match(/\p{L}/gu) || []).length;

// Required text field: separate messages for empty, too short, too long and bad characters.
function textField({ min, max }, pattern, msgs) {
  return z
    .string()
    .trim()
    .min(1, { error: msgs.empty, abort: true })
    .refine((v) => letterCount(v) >= min, { error: msgs.short, abort: true })
    .refine((v) => v.length <= max, { error: msgs.long, abort: true })
    .refine((v) => pattern.test(v), msgs.pattern);
}

// Letters from any script, plus the punctuation real names use: "Dr. Ananya Rao", "D'Souza", "Mary-Anne".
const NAME_PATTERN = /^\p{L}[\p{L}\p{M}\s.'-]*$/u;
// City names can also carry commas and brackets: "Navi Mumbai", "Bengaluru (Whitefield)", "Kochi, Kerala".
const CITY_PATTERN = /^\p{L}[\p{L}\p{M}\s.,'()-]*$/u;

// Input sanitisers used by the form as the user types or pastes.
export const sanitize = {
  // Digits only, max 10. A pasted "+91 98765 43210" or "098765 43210" keeps the last 10 digits.
  phone(v) {
    let d = v.replace(/\D/g, "");
    // Strip a country/trunk prefix only when it is unambiguous, so typing an 11th digit
    // after "9123456789" is simply ignored rather than shifting the number.
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    return d.slice(0, LIMITS.phone);
  },
  fullName: (v) => v.replace(/[^\p{L}\p{M}\s.'-]/gu, "").replace(/\s{2,}/g, " ").slice(0, LIMITS.fullName.max),
  city: (v) => v.replace(/[^\p{L}\p{M}\s.,'()-]/gu, "").replace(/\s{2,}/g, " ").slice(0, LIMITS.city.max),
};

export const leadSchema = z.object({
  fullName: textField(LIMITS.fullName, NAME_PATTERN, {
    empty: "Enter your full name.",
    short: `Name must have at least ${LIMITS.fullName.min} letters.`,
    long: `Name must be ${LIMITS.fullName.max} characters or fewer.`,
    pattern: "Use letters only (spaces, dots, hyphens and apostrophes are fine).",
  }),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your mobile number.")
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => INDIAN_MOBILE.test(v), "Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.")
    // Store one consistent format for the sales team and CRM: +91XXXXXXXXXX
    .transform((v) => `+91${v.slice(-10)}`),
  clinicType: z.enum(CLINIC_TYPES, { error: "Choose your hospital or clinic type." }),
  city: textField(LIMITS.city, CITY_PATTERN, {
    empty: "Enter your city.",
    short: `City must have at least ${LIMITS.city.min} letters.`,
    long: `City must be ${LIMITS.city.max} characters or fewer.`,
    pattern: "Use letters only for the city name.",
  }),
  interestedIn: z.enum(INTERESTS, { error: "Choose what you're interested in." }),
  budget: z.enum(BUDGETS, { error: "Choose your monthly marketing budget." }),
  // Honeypot: hidden from people, bots fill it in. Must be empty.
  website: z.string().max(0).optional().or(z.literal("")),
});

// Ad-click attribution captured from the landing URL (gclid, UTM tags). All optional.
export const attributionSchema = z.object({
  gclid: z.string().max(200).nullish(),
  utm_source: z.string().max(100).nullish(),
  utm_medium: z.string().max(100).nullish(),
  utm_campaign: z.string().max(150).nullish(),
  utm_term: z.string().max(150).nullish(),
  utm_content: z.string().max(150).nullish(),
  landingPage: z.string().max(300).nullish(),
});
