"use client";

import Image from "next/image";
import { useIntersectionObserver } from "@/hooks";
import { resumeData } from "@/data/resume";
import styles from "./Hero.module.css";

export default function Hero() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" ref={ref} className={`${styles.hero} ${isVisible ? styles.visible : ""}`}>
      <div className={styles.inner}>
        <div className={styles.imageWrapper}>
          <Image
            src="/corey.jpg"
            alt={resumeData.name}
            width={280}
            height={280}
            className={styles.photo}
            priority
          />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>
            The Great <span className={styles.accent}>{resumeData.name.split(" ")[0]}</span>{" "}
            {resumeData.name.split(" ")[1]} Website
          </h1>
          <p className={styles.tagline}>{resumeData.tagline}</p>
          <p className={styles.summary}>{resumeData.summary}</p>
          <div className={styles.contactRow}>
            <a href={`mailto:${resumeData.contact.email}`} className={styles.contactItem}>
              <span className={styles.contactIcon}>✉</span> {resumeData.contact.email}
            </a>
            <a href={resumeData.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
              <span className={styles.contactIcon}>in</span> LinkedIn
            </a>
            <a href={resumeData.contact.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
              <span className={styles.contactIcon}>⌥</span> GitHub
            </a>
            <span className={styles.contactItem}>
              <span className={styles.contactIcon}>◎</span> {resumeData.contact.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
