import { resumeData } from "@/data/resume";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import TimelineItem from "./TimelineItem";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading title="Professional Experience" subtitle="Where I've made an impact" />
      {resumeData.experience.map((exp) => (
        <TimelineItem key={`${exp.company}-${exp.title}`} experience={exp} />
      ))}
    </Section>
  );
}
