import Head from "next/head";
import { useRouter } from "next/router";
import { coursesAndPosts } from "../../data/universityData";
import styles from "../../styles/Posts.module.css";

export default function PostDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  // Wait until router query is ready on initial client render
  if (!router.isReady) {
    return <p>Loading record...</p>;
  }

  const record = coursesAndPosts.find(
    (item) => item.id.toLowerCase() === String(id).toLowerCase()
  );

  if (!record) {
    return (
      <div className={styles.container}>
        <h2>Record Not Found</h2>
        <p style={{ margin: "1rem 0" }}>
          No course or announcement matches the ID <strong>{id}</strong>.
        </p>
        <button
          type="button"
          onClick={() => router.push("/")}
          className={styles.backBtn}
        >
          &larr; Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{record.title} | CampusHub</title>
      </Head>

      <div className={styles.container}>
        <button
          type="button"
          onClick={() => router.push("/")}
          className={styles.backBtn}
        >
          &larr; Back to Portal
        </button>

        <div className={styles.header}>
          <span className={styles.codeBadge}>
            {record.type}: {record.code}
          </span>
          <h1 className={styles.title}>{record.title}</h1>
        </div>

        <div className={styles.infoGrid}>
          <div>
            <div className={styles.infoLabel}>Department</div>
            <div className={styles.infoValue}>{record.department}</div>
          </div>
          <div>
            <div className={styles.infoLabel}>Instructor / Lead</div>
            <div className={styles.infoValue}>{record.instructor}</div>
          </div>
          <div>
            <div className={styles.infoLabel}>Schedule</div>
            <div className={styles.infoValue}>{record.schedule}</div>
          </div>
          <div>
            <div className={styles.infoLabel}>Room / Location</div>
            <div className={styles.infoValue}>{record.room}</div>
          </div>
        </div>

        <h3 className={styles.subHeading}>Overview</h3>
        <p>{record.summary}</p>

        <h3 className={styles.subHeading}>Prerequisites / Requirements</h3>
        <p>{record.prerequisites.join(", ")}</p>

        <h3 className={styles.subHeading}>Latest Notices</h3>
        <ul className={styles.announcementList}>
          {record.announcements.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
