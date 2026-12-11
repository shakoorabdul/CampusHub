import Head from "next/head";
import Link from "next/link";
import { coursesAndPosts } from "../data/universityData";
import EnrollmentChecklist from "../components/EnrollmentChecklist";
import FacultyDirectory from "../components/FacultyDirectory";
import styles from "../styles/Home.module.css";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>CampusHub | Interactive University Course &amp; Student Portal</title>
      </Head>

      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Welcome to CampusHub</h1>
        <p className={styles.heroSubtitle}>
          Your centralized university portal for exploring course catalogs,
          reading registrar announcements, managing enrollment checklists, and
          connecting with faculty.
        </p>
      </section>

      {/* Course Catalog & Announcements (Dynamic Route Links) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Course Catalog &amp; Campus Announcements
          </h2>
        </div>

        <div className={styles.grid}>
          {coursesAndPosts.map((item) => (
            <article key={item.id} className={styles.card}>
              <div>
                <span
                  className={`${styles.badge} ${
                    item.type === "Announcement" ? styles.badgeAnnouncement : ""
                  }`}
                >
                  {item.type} &bull; {item.code}
                </span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.summary}</p>
              </div>

              <div>
                <div className={styles.cardMeta}>
                  <strong>Department:</strong> {item.department}
                  <br />
                  <strong>Instructor:</strong> {item.instructor}
                </div>
                <Link href={`/posts/${item.id}`} className={styles.button}>
                  View Details &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Enrollment Checklist & Filterable Faculty Directory */}
      <section className={styles.twoColumn}>
        <EnrollmentChecklist />
        <FacultyDirectory />
      </section>
    </>
  );
}
