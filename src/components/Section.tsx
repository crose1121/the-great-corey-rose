"use client";

import { ReactNode } from "react";
import { useIntersectionObserver } from "@/hooks";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export default function Section({ id, children, className = "", dark = false }: SectionProps) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={`${styles.section} ${dark ? styles.dark : ""} ${isVisible ? styles.visible : ""} ${className}`}
    >
      <div className={styles.container}>{children}</div>
    </section>
  );
}
