import { Experience } from "@/types";
import styles from "./TimelineItem.module.css";

interface TimelineItemProps {
  experience: Experience;
}

export default function TimelineItem({ experience }: TimelineItemProps) {
  return (
    <div className={styles.item}>
      <div className={styles.dot} />
      <div className={styles.card}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{experience.title}</h3>
            <p className={styles.company}>{experience.company}</p>
          </div>
          <div className={styles.meta}>
            <span className={styles.period}>{experience.period}</span>
            <span className={styles.location}>{experience.location}</span>
          </div>
        </div>
        <p className={styles.description}>{experience.description}</p>
        <ul className={styles.bullets}>
          {experience.bullets.map((bullet, i) => (
            <li key={i} className={styles.bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
