import { Section, SectionHeader } from "../ui/Section";
import StepTrack from "./StepTrack";
import { getContent } from "@/lib/content";

// Five steps on one track that fills as you scroll through the section.
export default async function Approach() {
  const { approach } = await getContent();
  return (
    <Section id="approach" tone="ground" aria-labelledby="approach-title">
      <SectionHeader id="approach-title" title={approach.title} lead={approach.lead} />
      <StepTrack steps={approach.steps} />
    </Section>
  );
}
