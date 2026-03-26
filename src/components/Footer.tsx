import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        © {new Date().getFullYear()} Corey Rose. Built with Next.js & TypeScript.
      </p>
    </footer>
  );
}
