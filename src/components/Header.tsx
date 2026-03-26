"use client";

import { useState } from "react";
import { useScrollSpy } from "@/hooks";
import { NavItem } from "@/types";
import styles from "./Header.module.css";

const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Resume", href: "/resume.pdf", isExternal: true },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["about", "skills", "experience", "projects", "education", "contact"];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);

  const handleNavClick = (href: string, isExternal?: boolean) => {
    setMobileOpen(false);
    if (isExternal) return;
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#about" className={styles.logo} onClick={() => handleNavClick("#about")}>
          CR
        </a>

        <button
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`${styles.nav} ${mobileOpen ? styles.navOpen : ""}`}>
          {NAV_ITEMS.map((item) =>
            item.isExternal ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.navLink}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                className={`${styles.navLink} ${activeId === item.href.replace("#", "") ? styles.active : ""}`}
                onClick={() => handleNavClick(item.href)}
              >
                {item.label}
              </button>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
