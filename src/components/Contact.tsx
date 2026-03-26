import { resumeData } from "@/data/resume";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact" dark>
      <SectionHeading title="Get In Touch" subtitle="Let's build something great together" />
      <div className={styles.content}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📧 Email</h3>
          <a href={`mailto:${resumeData.contact.email}`} className={styles.link}>
            {resumeData.contact.email}
          </a>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>💼 LinkedIn</h3>
          <a href={resumeData.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {resumeData.contact.linkedin}
          </a>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🖥️ GitHub</h3>
          <a href={resumeData.contact.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {resumeData.contact.github}
          </a>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📍 Location</h3>
          <p className={styles.text}>{resumeData.contact.location}</p>
        </div>
      </div>
    </Section>
  );
}
