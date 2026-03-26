import { resumeData } from "@/data/resume";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading title="Education" />
      <div className={styles.list}>
        {resumeData.education.map((edu) => (
          <div key={edu.institution} className={styles.card}>
            <h3 className={styles.institution}>{edu.institution}</h3>
            <p className={styles.program}>{edu.program}</p>
            {edu.detail && <p className={styles.detail}>{edu.detail}</p>}
          </div>
        ))}
      </div>

      <div className={styles.additional}>
        <h3 className={styles.additionalTitle}>Remote Work</h3>
        <p className={styles.additionalText}>{resumeData.remoteWork}</p>
      </div>

      <div className={styles.competencies}>
        <h3 className={styles.additionalTitle}>Core Competencies</h3>
        <div className={styles.chips}>
          {resumeData.competencies.map((c) => (
            <span key={c} className={styles.chip}>{c}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
