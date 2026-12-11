import Head from "next/head";
import styles from "../styles/Home.module.css";

const TEAM_MEMBERS = [
  {
    name: "Omar Mayow",
    role: "Frontend Development & Routing",
    responsibilities:
      "Project setup, directory architecture, shared Layout/Navbar components, and static page implementation.",
  },
  {
    name: "Shahin Hosain Shaify",
    role: "State Management & Component Logic",
    responsibilities:
      "Stateful React hooks, interactive user forms, and persistent localStorage enrollment checklists.",
  },
  {
    name: "Harith Abdullahi",
    role: "Styling & UI/UX Design",
    responsibilities:
      "Color palette, typography, responsive grid layouts, and component-scoped CSS Modules.",
  },
  {
    name: "Abdul Shakoor",
    role: "API Integration & Dynamic Routing",
    responsibilities:
      "Dynamic URL routes (/posts/[id]), university data schemas, and RESTful Next.js API endpoints.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | CampusHub University Portal</title>
      </Head>

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>About CampusHub</h1>
        <p className={styles.heroSubtitle}>
          CampusHub eliminates the fragmentation of campus resources by
          unifying course catalogs, academic notices, enrollment tracking, and
          faculty directories into a fast single-page-like experience powered by
          Next.js Pages Router.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Development Team &amp; Roles</h2>
        </div>

        <div className={styles.grid}>
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className={styles.card}>
              <div>
                <span className={styles.badge}>{member.role}</span>
                <h3 className={styles.cardTitle}>{member.name}</h3>
                <p className={styles.cardText}>{member.responsibilities}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
