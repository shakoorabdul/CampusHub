import styles from "../styles/Layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} CampusHub University Portal &mdash;
        Built with Next.js Pages Router
      </p>
    </footer>
  );
}
