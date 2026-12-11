import Image from "next/image";
import { Section, SectionTitle } from "../ui/Section";
import Node from "../ui/Node";
import { getContent } from "@/lib/content";
import { specialityPhotos } from "@/content/photos";

// One photo card per speciality, so a clinic owner can spot their own kind of practice at a glance.
export default async function Specialities() {
  const { specialities } = await getContent();
  return (
    <Section aria-labelledby="specialities-title">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <SectionTitle id="specialities-title">{specialities.title}</SectionTitle>
        <p data-reveal style={{ "--i": 1 }} className="text-[1.0625rem] leading-relaxed text-carbon-2">
          {specialities.lead}
        </p>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {specialities.items.map((item, i) => {
          const photo = specialityPhotos[item];
          return (
            <li key={item} data-reveal style={{ "--i": i % 3 }} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ground sm:rounded-[22px]">
                {photo && (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover transition-[scale] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 motion-reduce:transition-none"
                  />
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[1rem] font-bold leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-forest sm:text-[1.25rem]">{item}</span>
                <Node className="hidden shrink-0 scale-50 opacity-0 transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100 sm:block" />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-carbon-2">{specialities.note}</p>
    </Section>
  );
}
