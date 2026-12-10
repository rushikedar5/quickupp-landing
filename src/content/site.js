// All landing page copy, taken from the task document.
// Keeping content separate from components makes it easy for the marketing team to edit.

export const company = {
  name: "Quickupp Softech",
  legalName: "Quickupp Softech Pvt Ltd",
  email: "info@quickuppsoftech.com",
  phone: "+91 99756 83395",
  phoneHref: "tel:+919975683395",
  website: "https://www.quickuppsoftech.com",
  // Address exactly as given in the document. The PIN "4110587" has 7 digits and needs confirming.
  address: "Office 411, Suratwala Mark Plazzo, Hinjewadi Phase 1, Pune 4110587",
};

export const primaryCta = "Get your free healthcare growth audit";
export const secondaryCta = "Schedule a strategy call";

export const hero = {
  positioning: "Healthcare digital growth partner",
  title: "Helping hospitals and clinics attract more qualified patient enquiries",
  lead: "Strategic Google Ads, SEO and digital marketing solutions designed to help healthcare businesses improve online visibility, attract relevant patient enquiries and grow sustainably.",
  // Phrases emphasised on the page; each must appear verbatim in the text above.
  titleHighlight: "qualified patient enquiries",
  leadHighlights: ["Google Ads, SEO", "relevant patient enquiries"],
  trustLine: "Trusted by hospitals, speciality clinics, diagnostic centres and healthcare professionals.",
  proof: [
    { figure: "5+", label: "Years experience" },
    { figure: "100+", label: "Healthcare clients" },
  ],
};

// Illustrative only: one patient enquiry followed from search to visit. Not client data.
export const exampleJourney = {
  query: "ivf centre near me",
  search: {
    step: "01",
    when: "Tue, 9:38 pm",
    caption: "A patient in Pune searches after work",
    adTitle: "Your hospital · IVF consultations in Pune",
    adText: "Book a consultation with senior fertility specialists. Weekend slots available.",
    actions: ["Book a consultation"],
  },
  capture: {
    step: "02",
    when: "9:41 pm",
    title: "It reaches your front desk in seconds",
    alert: "New enquiry · IVF consultation",
    alertMeta: "via Google Ads · WhatsApp reply sent",
  },
  record: {
    step: "03",
    title: "Followed until it’s a booking",
    patient: "IVF consultation",
    source: "Google Ads",
    events: [
      { when: "Tue 9:41 pm", what: "Form sent from your landing page", status: "logged" },
      { when: "Wed 10:05 am", what: "Front desk calls back", status: "called" },
      { when: "Wed 10:12 am", what: "Booked for Saturday, 11:00 am", status: "booked" },
      { when: "Sat 11:00 am", what: "Patient attends the consultation", status: "booked" },
    ],
    note: "Illustrative example, not client data",
  },
  report: {
    step: "04",
    when: "Month end",
    title: "See which search brought them in, and what it cost",
    path: ["Search", "Ad", "Enquiry", "Visit"],
  },
};

export const trustStats = [
  { value: "5+", label: "Years of experience", detail: "Healthcare marketing expertise" },
  { value: "100+", label: "Hospitals and clinics", detail: "Trusted healthcare businesses" },
  { value: "360°", label: "Growth solutions", detail: "Marketing, technology and automation" },
  { value: "ROI", label: "Performance focused", detail: "Measurable marketing performance" },
];

export const problems = {
  title: "Getting website visitors but not enough patient enquiries?",
  lead: "Your hospital may offer excellent medical services, but are the right patients discovering you online?",
  items: [
    "Your hospital isn't appearing for important Google searches.",
    "Competitors are getting more visibility in your speciality.",
    "Your Google Ads generate enquiries, but they lack quality.",
    "Your website isn't converting visitors into appointment requests.",
    "You can't tell which marketing channels generate appointments.",
    "Your digital presence doesn't reflect your hospital's actual reputation.",
  ],
  // The phrase in each item above that carries the problem; shown in bold.
  highlights: [
    "important Google searches",
    "more visibility",
    "lack quality",
    "isn't converting visitors",
    "which marketing channels",
    "actual reputation",
  ],
  statement: "Your hospital deserves a digital growth strategy that works beyond likes, clicks and impressions.",
  cta: "Let's identify your growth opportunities",
};

export const solutions = {
  title: "Everything your hospital needs to grow digitally",
  lead: "An integrated approach to improve visibility, attract relevant enquiries and build long-term digital authority.",
  items: [
    { icon: "target", title: "Google Ads and performance marketing", text: "Reach people actively searching for your treatments, specialities and healthcare services." },
    { icon: "search", title: "SEO and AI search optimization", text: "Improve your hospital's visibility across Google and emerging AI-powered search platforms." },
    { icon: "video", title: "Social media management", text: "Build trust through doctor-led content, educational posts, reels and speciality awareness." },
    { icon: "layout", title: "Website and landing page development", text: "Create professional digital experiences that make it easier for patients to explore services and request appointments." },
    { icon: "list", title: "CRM and patient enquiry tracking", text: "Track incoming enquiries, follow-ups, appointment status and marketing performance." },
    { icon: "doctor", title: "Doctor personal branding and reputation management", text: "Strengthen doctors' digital authority and build a credible online presence." },
  ],
  cta: "Discuss your hospital's growth strategy",
};

export const specialities = {
  title: "Specialized digital marketing for healthcare businesses",
  lead: "We understand that every healthcare speciality has different patient acquisition requirements.",
  items: ["Multi-speciality hospitals", "Dental clinics", "Dermatology clinics", "IVF and fertility centres", "Eye hospitals", "Diagnostic centres"],
  note: "Also serving orthopaedic clinics, speciality hospitals and independent healthcare professionals.",
};

export const approach = {
  title: "More than advertising. A complete patient acquisition strategy",
  lead: "We focus on the complete digital journey, from the moment a prospective patient searches online to when they enquire about an appointment.",
  steps: [
    { title: "Research and healthcare growth audit", text: "Understand your current digital presence, competitors and growth opportunities." },
    { title: "Targeted patient acquisition", text: "Reach relevant audiences through Google Ads, SEO and local search." },
    { title: "Conversion-focused landing pages", text: "Make it easier for prospective patients to explore services and contact your hospital." },
    { title: "Enquiry tracking and follow-ups", text: "Track enquiries, follow-ups and appointment status through structured systems." },
    { title: "Performance monitoring and optimization", text: "Review campaign performance and continuously identify improvement opportunities." },
  ],
};

export const whyUs = {
  kicker: "Why Quickupp Softech?",
  title: "A healthcare growth partner that understands your business",
  items: [
    { title: "Healthcare marketing experience", text: "5+ years of experience in healthcare marketing." },
    { title: "Industry trust", text: "Trusted by 100+ hospitals and clinics." },
    { title: "Integrated expertise", text: "Marketing, technology, websites and automation under one roof." },
    { title: "Data-driven decisions", text: "Focus on measurable campaign performance and enquiry tracking." },
    { title: "Dedicated account management", text: "Structured communication, reporting and performance reviews." },
    { title: "Customized strategies", text: "Solutions aligned with your specialities, business goals and marketing requirements." },
  ],
};

export const clients = {
  title: "Trusted by healthcare businesses. Driven by growth",
  lead: "We partner with hospitals, speciality clinics and healthcare professionals to strengthen their digital presence and build sustainable patient acquisition systems.",
  categories: [
    { title: "Hospitals", text: "Multi-speciality and speciality hospitals" },
    { title: "Dental clinics", text: "Dental and oral healthcare practices" },
    { title: "Speciality clinics", text: "Dermatology, IVF and other specialities" },
    { title: "Diagnostic centres", text: "Diagnostics and healthcare services" },
  ],
  // PLACEHOLDER logos (stock/template artwork supplied for layout): replace with real client logos before launch.
  logos: [
    { name: "Greenleaf Clinic", src: "/logos/logo-leaf-cross.png" },
    { name: "Health Care Primary Hospital", src: "/logos/logo-drop-cross.png" },
    { name: "Caduceus Medical Centre", src: "/logos/logo-caduceus.png" },
    { name: "Remington Multispeciality Hospital", src: "/logos/logo-tower.png" },
    { name: "Orbit Health", src: "/logos/logo-orbit-cross.png" },
    { name: "Family Heart Clinic", src: "/logos/logo-family-heart.png" },
  ],
  nextPartner: "Want to be our next healthcare growth partner?",
};

export const leadSection = {
  title: "Ready to grow your hospital or clinic?",
  lead: "Let's identify what's limiting your digital growth and build a strategy to attract more relevant patient enquiries.",
  offerTitle: "Get your free healthcare growth audit",
  offerText: "Discover opportunities across Google Ads, SEO, website performance and your patient enquiry journey.",
  assurances: ["No-obligation consultation", "Personalized growth recommendations"],
  formTitle: "Request your free healthcare growth audit",
  formLead: "Tell us a little about your healthcare business. Our team will connect with you to understand your requirements.",
  submit: "Request free growth audit",
};

export const faqs = [
  { q: "Do you specialize in healthcare digital marketing?", a: "Yes. We have over 5 years of healthcare marketing experience and have worked with 100+ hospitals and clinics." },
  { q: "Can you generate patient enquiries through Google Ads?", a: "We create targeted Google Ads campaigns to help hospitals and clinics reach people searching for relevant treatments and specialities." },
  { q: "Do you work with individual speciality clinics?", a: "Yes. We work with dental, dermatology, IVF, eye, orthopaedic and other speciality clinics, along with multi-speciality hospitals." },
  { q: "Do you provide website and landing page development?", a: "Yes. We develop healthcare websites and campaign-specific landing pages designed to improve the patient enquiry journey." },
  { q: "Can you track how many enquiries convert into appointments?", a: "Yes. We offer customised enquiry tracking and CRM solutions to help hospitals monitor leads, follow-ups and appointment status." },
  { q: "Do you guarantee patient footfall?", a: "We focus on building measurable digital marketing strategies and improving enquiry generation. Actual patient appointments depend on several factors, including demand, location, service offering and the hospital's follow-up process." },
];

export const finalCta = {
  title: "Your next stage of healthcare growth starts here",
  lead: "Partner with Quickupp Softech for strategic healthcare marketing, technology and measurable growth.",
  proof: ["5+ years healthcare marketing experience", "100+ hospitals and clinics trusted"],
  cta: "Talk to our healthcare growth team",
};
