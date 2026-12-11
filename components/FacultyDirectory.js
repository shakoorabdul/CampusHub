import { useState, useEffect } from "react";
import styles from "../styles/Directory.module.css";

const DEPARTMENTS = [
  "All",
  "Computer Science",
  "Software Engineering",
  "Information Systems",
];

export default function FacultyDirectory() {
  const [selectedDept, setSelectedDept] = useState("All");
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaculty() {
      setLoading(true);
      try {
        const query =
          selectedDept === "All"
            ? ""
            : `?department=${encodeURIComponent(selectedDept)}`;
        const response = await fetch(`/api/faculty${query}`);
        const data = await response.json();
        setFaculty(data);
      } catch (error) {
        console.error("Failed to fetch faculty records:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFaculty();
  }, [selectedDept]);

  return (
    <div className={styles.panel}>
      <div className={styles.controls}>
        <h3 className={styles.title}>Faculty &amp; Department Directory</h3>
        <div className={styles.filterGroup}>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`${styles.filterBtn} ${
                selectedDept === dept ? styles.activeFilter : ""
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p>Loading faculty directory...</p>
      ) : (
        <div className={styles.facultyList}>
          {faculty.map((member) => (
            <div key={member.id} className={styles.facultyCard}>
              <div>
                <div className={styles.facultyName}>{member.name}</div>
                <div className={styles.facultyRole}>
                  {member.title} &bull; {member.department}
                </div>
                <div className={styles.facultyDetails}>
                  Office: <strong>{member.office}</strong> | Email:{" "}
                  {member.email}
                </div>
                <div className={styles.facultyDetails}>
                  Assigned Courses: {member.courses.join(", ")}
                </div>
              </div>
              <span className={styles.loadBadge}>{member.teachingLoad}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
