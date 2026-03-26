import { resumeData } from "@/data/resume";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import SkillCategory from "./SkillCategory";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <Section id="skills" dark>
      <SectionHeading title="Technical Skills" subtitle="Technologies & tools I work with" />
      <div className={styles.grid}>
        {resumeData.skills.map((category) => (
          <SkillCategory key={category.label} category={category} />
        ))}
      </div>
    </Section>
  );
}
