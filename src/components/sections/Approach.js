import { Section, SectionHeader } from "../ui/Section";
import StepTrack from "./StepTrack";
import { approach } from "@/content/site";

// Five steps on one track that fills as you scroll through the section.
export default function Approach() {
  return (
    <Section id="approach" tone="ground" aria-labelledby="approach-title">
      <SectionHeader id="approach-title" title={approach.title} lead={approach.lead} />
      <StepTrack steps={approach.steps} />
    </Section>
  );
}
