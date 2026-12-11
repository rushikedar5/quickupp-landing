// The landing page copy that can be edited from /admin/content.
//
// Each section maps a slice of the defaults in content/site.js to a set of form fields
// (`read`), and writes the edited values back onto the full content object (`write`).
// Anything not listed here (photos, the illustrative enquiry example, icons, the company
// name) stays in code. Field types:
//   text      one line
//   textarea  a paragraph
//   list      a list of short lines            (min / max items, or fixed to the default count)
//   items     a list of records with sub-fields (same options as list)
// `max` is a character limit. `optional` allows an empty value.

const zip = (texts, highlights) => texts.map((text, i) => ({ text, highlight: highlights[i] ?? "" }));

export const sections = [
  {
    key: "company",
    title: "Contact details",
    description: "Phone, email and address in the header, footer, lead form and legal pages.",
    fields: [
      { key: "phone", label: "Phone number", type: "text", max: 24, hint: "Shown as written; the call link uses its digits, e.g. +91 99756 83395." },
      { key: "email", label: "Email address", type: "text", max: 120 },
      { key: "address", label: "Office address", type: "textarea", max: 200 },
    ],
    read: (c) => ({ phone: c.company.phone, email: c.company.email, address: c.company.address }),
    write: (c, d) => ({ ...c, company: { ...c.company, ...d, phoneHref: `tel:${d.phone.replace(/[^\d+]/g, "")}` } }),
  },
  {
    key: "buttons",
    title: "Main buttons",
    description: "The two calls to action used across the page.",
    fields: [
      { key: "primary", label: "Primary button", type: "text", max: 48, hint: "The lime button that leads to the audit form." },
      { key: "secondary", label: "Secondary button", type: "text", max: 40, hint: "Header button and the outlined button in the hero." },
    ],
    read: (c) => ({ primary: c.primaryCta, secondary: c.secondaryCta }),
    write: (c, d) => ({ ...c, primaryCta: d.primary, secondaryCta: d.secondary }),
  },
  {
    key: "hero",
    title: "Hero",
    description: "The first screen: headline, intro and the proof line under the buttons.",
    fields: [
      { key: "title", label: "Headline", type: "textarea", max: 110 },
      { key: "titleHighlight", label: "Headline phrase in lime", type: "text", max: 60, optional: true, hint: "Must match words in the headline exactly." },
      { key: "lead", label: "Intro paragraph", type: "textarea", max: 280 },
      { key: "leadHighlights", label: "Intro phrases in bold", type: "list", max: 60, min: 0, maxItems: 4, hint: "Each must match words in the intro exactly." },
      { key: "positioning", label: "Positioning", type: "text", max: 60, hint: "Starts the proof line: “Your healthcare digital growth partner: …”" },
      { key: "proof", label: "Proof points", type: "items", min: 1, maxItems: 3, itemLabel: "Proof point", fields: [
        { key: "figure", label: "Figure", type: "text", max: 8 },
        { key: "label", label: "Label", type: "text", max: 40 },
      ] },
      { key: "trustLine", label: "Trust line", type: "textarea", max: 160 },
    ],
    read: (c) => {
      const { title, titleHighlight, lead, leadHighlights, positioning, proof, trustLine } = c.hero;
      return { title, titleHighlight, lead, leadHighlights, positioning, proof, trustLine };
    },
    write: (c, d) => ({ ...c, hero: { ...c.hero, ...d } }),
  },
  {
    key: "trustStats",
    title: "Stats row",
    description: "The four figures under the hero.",
    fields: [
      { key: "items", label: "Stats", type: "items", fixed: true, itemLabel: "Stat", fields: [
        { key: "value", label: "Figure", type: "text", max: 8 },
        { key: "label", label: "Label", type: "text", max: 40 },
        { key: "detail", label: "Detail", type: "text", max: 60 },
      ] },
    ],
    read: (c) => ({ items: c.trustStats }),
    write: (c, d) => ({ ...c, trustStats: d.items }),
  },
  {
    key: "problems",
    title: "Problems",
    description: "“Getting website visitors but not enough patient enquiries?”",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 220 },
      { key: "items", label: "Problems", type: "items", min: 3, maxItems: 8, itemLabel: "Problem", fields: [
        { key: "text", label: "Problem", type: "textarea", max: 140 },
        { key: "highlight", label: "Phrase in bold", type: "text", max: 60, optional: true, hint: "Must match words in the problem exactly." },
      ] },
      { key: "statement", label: "Closing statement", type: "textarea", max: 160 },
      { key: "cta", label: "Button", type: "text", max: 48 },
    ],
    read: (c) => ({ title: c.problems.title, lead: c.problems.lead, items: zip(c.problems.items, c.problems.highlights), statement: c.problems.statement, cta: c.problems.cta }),
    write: (c, { items, ...rest }) => ({
      ...c,
      problems: { ...c.problems, ...rest, items: items.map((i) => i.text), highlights: items.map((i) => i.highlight) },
    }),
  },
  {
    key: "solutions",
    title: "Services",
    description: "The forest band of six service cards. Icons stay as they are.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 220 },
      { key: "items", label: "Services", type: "items", fixed: true, itemLabel: "Service", fields: [
        { key: "title", label: "Service", type: "text", max: 70 },
        { key: "text", label: "Description", type: "textarea", max: 180 },
      ] },
      { key: "cta", label: "Button", type: "text", max: 48 },
    ],
    read: (c) => ({ title: c.solutions.title, lead: c.solutions.lead, items: c.solutions.items.map(({ title, text }) => ({ title, text })), cta: c.solutions.cta }),
    // Keep each card's icon from the defaults, by position
    write: (c, { items, ...rest }) => ({
      ...c,
      solutions: { ...c.solutions, ...rest, items: items.map((it, i) => ({ ...c.solutions.items[i], ...it })) },
    }),
  },
  {
    key: "specialities",
    title: "Specialities",
    description: "Title and notes around the speciality photo grid. The six specialities are tied to their photos, so they stay in code.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 220 },
      { key: "note", label: "Note under the grid", type: "textarea", max: 200 },
    ],
    read: (c) => ({ title: c.specialities.title, lead: c.specialities.lead, note: c.specialities.note }),
    write: (c, d) => ({ ...c, specialities: { ...c.specialities, ...d } }),
  },
  {
    key: "approach",
    title: "Approach",
    description: "The numbered steps.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 220 },
      { key: "steps", label: "Steps", type: "items", min: 3, maxItems: 6, itemLabel: "Step", fields: [
        { key: "title", label: "Step", type: "text", max: 60 },
        { key: "text", label: "Description", type: "textarea", max: 160 },
      ] },
    ],
    read: (c) => ({ title: c.approach.title, lead: c.approach.lead, steps: c.approach.steps }),
    write: (c, d) => ({ ...c, approach: { ...c.approach, ...d } }),
  },
  {
    key: "whyUs",
    title: "Why us",
    description: "Reasons to choose Quickupp, beside the consultation photo.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "items", label: "Reasons", type: "items", min: 2, maxItems: 8, itemLabel: "Reason", fields: [
        { key: "title", label: "Reason", type: "text", max: 60 },
        { key: "text", label: "Description", type: "textarea", max: 160 },
      ] },
    ],
    read: (c) => ({ title: c.whyUs.title, items: c.whyUs.items }),
    write: (c, d) => ({ ...c, whyUs: { ...c.whyUs, ...d } }),
  },
  {
    key: "clients",
    title: "Clients section",
    description: "Text around the logo strip. The logos themselves are managed under Clients.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 260 },
      { key: "categories", label: "Client types", type: "items", fixed: true, itemLabel: "Client type", fields: [
        { key: "title", label: "Type", type: "text", max: 40 },
        { key: "text", label: "Description", type: "text", max: 80 },
      ] },
      { key: "nextPartner", label: "Closing line", type: "text", max: 80 },
    ],
    read: (c) => ({ title: c.clients.title, lead: c.clients.lead, categories: c.clients.categories, nextPartner: c.clients.nextPartner }),
    write: (c, d) => ({ ...c, clients: { ...c.clients, ...d } }),
  },
  {
    key: "leadSection",
    title: "Audit form",
    description: "The free growth audit offer and the lead form’s heading and button. Form fields stay in code.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 220 },
      { key: "offerTitle", label: "Offer title", type: "text", max: 60 },
      { key: "offerText", label: "Offer text", type: "textarea", max: 200 },
      { key: "assurances", label: "Assurances", type: "list", max: 60, min: 1, maxItems: 4 },
      { key: "formTitle", label: "Form title", type: "text", max: 70 },
      { key: "formLead", label: "Form intro", type: "textarea", max: 200 },
      { key: "submit", label: "Submit button", type: "text", max: 40 },
    ],
    read: (c) => {
      const { title, lead, offerTitle, offerText, assurances, formTitle, formLead, submit } = c.leadSection;
      return { title, lead, offerTitle, offerText, assurances, formTitle, formLead, submit };
    },
    write: (c, d) => ({ ...c, leadSection: { ...c.leadSection, ...d } }),
  },
  {
    key: "faqs",
    title: "FAQs",
    description: "Questions and answers. Also sent to Google as FAQ structured data.",
    fields: [
      { key: "items", label: "Questions", type: "items", min: 1, maxItems: 12, itemLabel: "Question", fields: [
        { key: "q", label: "Question", type: "text", max: 120 },
        { key: "a", label: "Answer", type: "textarea", max: 500 },
      ] },
    ],
    read: (c) => ({ items: c.faqs }),
    write: (c, d) => ({ ...c, faqs: d.items }),
  },
  {
    key: "finalCta",
    title: "Final call to action",
    description: "The closing panel above the footer.",
    fields: [
      { key: "title", label: "Title", type: "textarea", max: 110 },
      { key: "lead", label: "Intro", type: "textarea", max: 200 },
      { key: "proof", label: "Proof points", type: "list", max: 60, min: 0, maxItems: 3 },
      { key: "cta", label: "Button", type: "text", max: 48 },
    ],
    read: (c) => ({ title: c.finalCta.title, lead: c.finalCta.lead, proof: c.finalCta.proof, cta: c.finalCta.cta }),
    write: (c, d) => ({ ...c, finalCta: { ...c.finalCta, ...d } }),
  },
];

export const sectionByKey = Object.fromEntries(sections.map((s) => [s.key, s]));

// ---- Validation -------------------------------------------------------------------------------
// Cleans submitted values against a section's fields. Returns { data } or { errors }, where
// errors maps a field path (e.g. "items.2.q") to a message the editor shows beside that field.

const clean = (v) => String(v ?? "").replace(/\r\n/g, "\n").trim();

function checkText(field, value, path, errors) {
  const v = field.type === "textarea" ? clean(value) : clean(value).replace(/\s+/g, " ");
  if (!v && !field.optional) errors[path] = "This can’t be empty.";
  else if (field.max && v.length > field.max) errors[path] = `Keep it under ${field.max} characters (now ${v.length}).`;
  return v;
}

function countRule(field, defaults) {
  if (field.fixed) return { min: defaults.length, max: defaults.length };
  return { min: field.min ?? 1, max: field.maxItems ?? 20 };
}

export function validateSection(section, input, defaults) {
  const errors = {};
  const data = {};
  for (const f of section.fields) {
    const value = input?.[f.key];
    if (f.type === "text" || f.type === "textarea") {
      data[f.key] = checkText(f, value, f.key, errors);
      continue;
    }
    const arr = Array.isArray(value) ? value : [];
    const { min, max } = countRule(f, defaults[f.key] ?? []);
    if (arr.length < min || arr.length > max) {
      errors[f.key] = min === max ? `Needs exactly ${min}.` : `Needs between ${min} and ${max}.`;
    }
    if (f.type === "list") {
      data[f.key] = arr.slice(0, max).map((v, i) => checkText({ ...f, type: "text" }, v, `${f.key}.${i}`, errors));
    } else {
      data[f.key] = arr.slice(0, max).map((row, i) =>
        Object.fromEntries(f.fields.map((sf) => [sf.key, checkText(sf, row?.[sf.key], `${f.key}.${i}.${sf.key}`, errors)]))
      );
    }
  }
  if (section.key === "company" && data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address.";
  if (section.key === "company" && data.phone && (data.phone.match(/\d/g) ?? []).length < 8) errors.phone = "Enter a full phone number.";
  // Highlighted phrases only work when they appear word for word in their text
  const missing = "Not found in the text above. Copy the words exactly, or leave it empty.";
  if (section.key === "hero") {
    if (data.titleHighlight && !data.title.includes(data.titleHighlight)) errors.titleHighlight = missing;
    data.leadHighlights?.forEach((h, i) => {
      if (h && !data.lead.includes(h)) errors[`leadHighlights.${i}`] = missing;
    });
  }
  if (section.key === "problems") {
    data.items?.forEach((it, i) => {
      if (it.highlight && !it.text.includes(it.highlight)) errors[`items.${i}.highlight`] = missing;
    });
  }
  return Object.keys(errors).length ? { errors } : { data };
}
