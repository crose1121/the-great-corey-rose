import { resumeData } from "@/data/resume";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <Section id="projects" dark>
      <SectionHeading title="Projects" subtitle="Things I've built" />
      <div className={styles.grid}>
        {resumeData.projects.map((project) => (
          <div key={project.name} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.tagline}>{project.tagline}</p>
              <span className={styles.tech}>{project.tech}</span>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {project.url} →
                </a>
              )}
            </div>
            <ul className={styles.bullets}>
              {project.bullets.map((bullet, i) => (
                <li key={i} className={styles.bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
