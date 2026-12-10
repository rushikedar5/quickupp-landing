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

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => INDIAN_MOBILE.test(v), "Enter a valid 10-digit Indian mobile number.")
    // Store one consistent format for the sales team and CRM: +91XXXXXXXXXX
    .transform((v) => `+91${v.slice(-10)}`),
  clinicType: z.enum(CLINIC_TYPES, { error: "Choose your hospital or clinic type." }),
  city: z.string().trim().min(2, "Enter your city.").max(60, "City name is too long."),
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
