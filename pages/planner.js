import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { coursesAndPosts } from "../data/universityData";
import styles from "../styles/Planner.module.css";

const CHECKLIST_STORAGE_KEY = "campushub_enrollment_checklist";
const PLANNER_STORAGE_KEY = "campushub_term_planner_ids";

const DEFAULT_TASKS = [
  { id: 1, text: "Verify prerequisite clearances for CS 301", completed: true },
  { id: 2, text: "Meet with Academic Advisor for Fall sign-off", completed: false },
  { id: 3, text: "Confirm tuition & financial aid hold status", completed: false },
  { id: 4, text: "Submit lab section preferences for WEB 402", completed: false },
];

function extractDays(schedule = "") {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return days.filter((day) => schedule.toLowerCase().includes(day.toLowerCase()));
}

function hasDayConflict(scheduleA = "", scheduleB = "") {
  const daysA = extractDays(scheduleA);
  const daysB = extractDays(scheduleB);
  return daysA.some((day) => daysB.includes(day));
}

function CourseOptionRow({ course, isSelected, onToggle }) {
  return (
    <div
      className={`${styles.courseRow} ${isSelected ? styles.courseRowActive : ""}`}
    >
      <div>
        <div className={styles.courseCode}>
          {course.code} &bull; {course.credits} Credits
        </div>
        <div className={styles.courseName}>{course.title}</div>
        <div className={styles.courseMeta}>
          {course.schedule} &bull; {course.room}
        </div>
        <div className={styles.courseMeta}>
          Prerequisites: {(course.prerequisites || []).join(", ")}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggle(course.id)}
        className={`${styles.selectBtn} ${isSelected ? styles.removeBtn : ""}`}
      >
        {isSelected ? "Remove" : "+ Add"}
      </button>
    </div>
  );
}

export default function PlannerPage() {
  const courseCatalog = coursesAndPosts.filter((item) => item.type === "Course");

  const [selectedIds, setSelectedIds] = useState([]);
  const [completedPrereqs, setCompletedPrereqs] = useState(["CS 201"]);
  const [hydrated, setHydrated] = useState(false);
  const [syncNotice, setSyncNotice] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(PLANNER_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSelectedIds(parsed);
        }
      } catch {
        setSelectedIds([]);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(selectedIds));
    }
  }, [selectedIds, hydrated]);

  const toggleCourse = (courseId) => {
    setSyncNotice("");
    setSelectedIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const togglePrereq = (code) => {
    setCompletedPrereqs((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  const availablePrereqs = Array.from(
    new Set(
      courseCatalog.flatMap((course) =>
        (course.prerequisites || []).filter(
          (req) => req.toLowerCase() !== "none"
        )
      )
    )
  );

  const selectedCourses = courseCatalog.filter((course) =>
    selectedIds.includes(course.id)
  );

  const totalCredits = selectedCourses.reduce(
    (sum, course) => sum + (Number(course.credits) || 0),
    0
  );

  const evaluatedCourses = selectedCourses.map((course) => {
    const prereqs = (course.prerequisites || []).filter(
      (req) => req.toLowerCase() !== "none"
    );
    const missingPrereqs = prereqs.filter(
      (req) => !completedPrereqs.includes(req)
    );

    const conflictingCourses = selectedCourses.filter(
      (other) =>
        other.id !== course.id &&
        hasDayConflict(course.schedule, other.schedule)
    );

    return {
      ...course,
      missingPrereqs,
      conflictingCourses,
    };
  });

  const conflictCount = evaluatedCourses.reduce(
    (sum, c) => sum + c.conflictingCourses.length,
    0
  );

  const missingPrereqCount = evaluatedCourses.reduce(
    (sum, c) => sum + c.missingPrereqs.length,
    0
  );

  const handleSyncToChecklist = () => {
    if (selectedCourses.length === 0) return;

    let existingTasks = DEFAULT_TASKS;
    const savedTasks = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (savedTasks) {
      try {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed)) {
          existingTasks = parsed;
        }
      } catch {
        existingTasks = DEFAULT_TASKS;
      }
    }

    let addedCount = 0;
    const updatedTasks = [...existingTasks];

    selectedCourses.forEach((course, index) => {
      const label = `Enroll & review syllabus for ${course.code} (${course.title})`;
      const alreadyThere = updatedTasks.some(
        (t) => t.text.toLowerCase() === label.toLowerCase()
      );
      if (!alreadyThere) {
        updatedTasks.push({
          id: Date.now() + index,
          text: label,
          completed: false,
        });
        addedCount += 1;
      }
    });

    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(updatedTasks));
    setSyncNotice(
      addedCount > 0
        ? `Added ${addedCount} course task(s) to your Enrollment Checklist.`
        : "All selected courses are already in your Enrollment Checklist."
    );
  };

  return (
    <>
      <Head>
        <title>Term Planner | CampusHub</title>
      </Head>

      <section className={styles.banner}>
        <div>
          <h1 className={styles.bannerTitle}>Term Course Planner</h1>
          <p className={styles.bannerSubtitle}>
            Build a semester course list, check completed prerequisites, spot
            shared schedule days, and sync tasks to your enrollment checklist.
          </p>
        </div>

        <div className={styles.summaryRow}>
          <div className={styles.summaryBox}>
            <span className={styles.summaryNum}>{selectedCourses.length}</span>
            <span className={styles.summaryLabel}>Courses</span>
          </div>
          <div className={styles.summaryBox}>
            <span className={styles.summaryNum}>{totalCredits}</span>
            <span className={styles.summaryLabel}>Credits</span>
          </div>
          <div className={styles.summaryBox}>
            <span className={styles.summaryNum}>{missingPrereqCount}</span>
            <span className={styles.summaryLabel}>Prereq Gaps</span>
          </div>
          <div className={styles.summaryBox}>
            <span className={styles.summaryNum}>{conflictCount}</span>
            <span className={styles.summaryLabel}>Day Overlaps</span>
          </div>
        </div>
      </section>

      {syncNotice && <div className={styles.noticeBanner}>{syncNotice}</div>}

      <div className={styles.layoutGrid}>
        <div>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Available Courses</h2>
            <p className={styles.cardHint}>
              Select courses to add or remove them from your term plan.
            </p>

            <div className={styles.courseStack}>
              {courseCatalog.map((course) => (
                <CourseOptionRow
                  key={course.id}
                  course={course}
                  isSelected={selectedIds.includes(course.id)}
                  onToggle={toggleCourse}
                />
              ))}
            </div>
          </section>

          <section className={`${styles.card} ${styles.topGap}`}>
            <h2 className={styles.cardTitle}>Completed Prerequisites</h2>
            <p className={styles.cardHint}>
              Toggle prerequisites you have already finished to check readiness.
            </p>

            <div className={styles.prereqList}>
              {availablePrereqs.map((code) => {
                const checked = completedPrereqs.includes(code);
                return (
                  <label key={code} className={styles.prereqChip}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePrereq(code)}
                    />
                    <span>{code}</span>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        <section className={styles.card}>
          <div className={styles.planHeader}>
            <div>
              <h2 className={styles.cardTitle}>Selected Term Plan</h2>
              <p className={styles.cardHint}>
                Total: <strong>{totalCredits}</strong> credits across{" "}
                <strong>{selectedCourses.length}</strong> course(s)
              </p>
            </div>

            <div className={styles.actionGroup}>
              <button
                type="button"
                onClick={handleSyncToChecklist}
                disabled={selectedCourses.length === 0}
                className={styles.syncBtn}
              >
                Sync to Checklist
              </button>
              {selectedCourses.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setSyncNotice("");
                  }}
                  className={styles.clearBtn}
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {evaluatedCourses.length === 0 ? (
            <div className={styles.emptyBox}>
              <p>No courses selected yet.</p>
              <p className={styles.cardHint}>
                Click <strong>+ Add</strong> on any course to start planning your
                term.
              </p>
            </div>
          ) : (
            <div className={styles.planList}>
              {evaluatedCourses.map((course) => {
                const hasMissing = course.missingPrereqs.length > 0;
                const hasConflict = course.conflictingCourses.length > 0;

                return (
                  <div key={course.id} className={styles.planItem}>
                    <div className={styles.planTop}>
                      <div>
                        <span className={styles.courseCode}>{course.code}</span>
                        <h3 className={styles.planTitle}>{course.title}</h3>
                        <p className={styles.courseMeta}>
                          {course.schedule} &bull; {course.instructor}
                        </p>
                      </div>

                      <div className={styles.badgeStack}>
                        {!hasMissing && !hasConflict && (
                          <span className={styles.okBadge}>Ready</span>
                        )}
                        {hasMissing && (
                          <span className={styles.warnBadge}>
                            Missing: {course.missingPrereqs.join(", ")}
                          </span>
                        )}
                        {hasConflict && (
                          <span className={styles.conflictBadge}>
                            Day Overlap:{" "}
                            {course.conflictingCourses
                              .map((c) => c.code)
                              .join(", ")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.planFooter}>
                      <Link
                        href={`/posts/${course.id}`}
                        className={styles.detailLink}
                      >
                        View Course Details &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCourse(course.id)}
                        className={styles.smallRemove}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
