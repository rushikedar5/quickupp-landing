// Photography used across the landing page. All from Unsplash, under the Unsplash License
// (free for commercial use, no attribution required). Credits kept here for the record.
import heroConsultation from "@/assets/photos/hero-consultation.jpg";
import heroCorridor from "@/assets/photos/hero-corridor.jpg";
import bgWard from "@/assets/photos/bg-ward.jpg";
import whyDoctorPatient from "@/assets/photos/why-xray.jpg";
import specMulti from "@/assets/photos/spec-multispeciality.jpg";
import specDental from "@/assets/photos/spec-dental.jpg";
import specDerm from "@/assets/photos/spec-dermatology.jpg";
import specIvf from "@/assets/photos/spec-ivf.jpg";
import specEye from "@/assets/photos/spec-eye.jpg";
import specDiag from "@/assets/photos/spec-diagnostics.jpg";

export const photos = {
  hero: {
    src: heroConsultation,
    alt: "A doctor at her desk talking with a patient during a consultation",
    credit: "Vitaly Gariev, unsplash.com/photos/MJmsLpeHPfg",
  },
  whyUs: {
    src: whyDoctorPatient,
    alt: "A doctor showing an X-ray scan to an older patient",
    credit: "Vitaly Gariev, unsplash.com/photos/Tn0fjekZemA",
  },
};

// Section backgrounds: shown faint under the forest bands, so they set the scene without competing with text.
export const backgrounds = {
  services: { src: bgWard, opacity: 0.16, credit: "Irshad Pathan, unsplash.com" },
  // Behind the dark hero: the corridor blended into forest-deep, kept low so the copy stays crisp.
  hero: { src: heroCorridor, opacity: 0.6, credit: "Tasha Kostyuk, unsplash.com/photos/Pk-KuizxQv8" },
  audit: { src: heroCorridor, opacity: 0.2, credit: "Tasha Kostyuk, unsplash.com/photos/Pk-KuizxQv8" },
};

// Keyed by the speciality names in content/site.js (specialities.items).
export const specialityPhotos = {
  "Multi-speciality hospitals": { src: specMulti, alt: "A modern hospital room with an adjustable bed", credit: "Irshad Pathan, unsplash.com/photos/3EIraOmufG4" },
  "Dental clinics": { src: specDental, alt: "A dentist talking with a patient in a dental clinic", credit: "Harold Hisona, unsplash.com/photos/Bg81yWKZlMg" },
  "Dermatology clinics": { src: specDerm, alt: "A patient receiving a skin treatment", credit: "Look Studio, unsplash.com/photos/HtXyytr9304" },
  "IVF and fertility centres": { src: specIvf, alt: "An expecting mother holding an ultrasound scan", credit: "Volodymyr Hryshchenko, unsplash.com/photos/87ev1NvhDsU" },
  "Eye hospitals": { src: specEye, alt: "A patient looking into an eye examination machine", credit: "Judy Beth Morris, unsplash.com/photos/Y0D5L-qKUcw" },
  "Diagnostic centres": { src: specDiag, alt: "Blood sample tubes in a diagnostics lab rack", credit: "Testalize.me, unsplash.com/photos/0jE8ynV4mis" },
};
