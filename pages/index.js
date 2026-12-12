import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { coursesAndPosts, facultyList } from "../data/universityData";
import FacultyDirectory from "../components/FacultyDirectory";
import styles from "../styles/Home.module.css";
import checklistStyles from "../styles/Checklist.module.css";

const DEFAULT_TASKS = [
  { id: 1, text: "Verify prerequisite clearances for CS 301", completed: true },
  { id: 2, text: "Meet with Academic Advisor for Fall sign-off", completed: false },
  { id: 3, text: "Confirm tuition & financial aid hold status", completed: false },
  { id: 4, text: "Submit lab section preferences for WEB 402", completed: false },
];

const STORAGE_KEY = "campushub_enrollment_checklist";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [newTask, setNewTask] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch {
        setTasks(DEFAULT_TASKS);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, hydrated]);

  const filteredCatalog = coursesAndPosts.filter((item) => {
    const matchesType =
      selectedType === "All" || item.type === selectedType;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query) ||
      item.department.toLowerCase().includes(query) ||
      item.instructor.toLowerCase().includes(query);

    return matchesType && matchesSearch;
  });

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setNewTask("");
  };

  const handleQuickAddCourse = (item) => {
    const taskText = `Review syllabus & prerequisites for ${item.code} (${item.title})`;
    const alreadyExists = tasks.some(
      (task) => task.text.toLowerCase() === taskText.toLowerCase()
    );
    if (alreadyExists) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text: taskText, completed: false },
    ]);
  };

  const isCourseInChecklist = (item) => {
    const taskText = `Review syllabus & prerequisites for ${item.code} (${item.title})`;
    return tasks.some(
      (task) => task.text.toLowerCase() === taskText.toLowerCase()
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const courseCount = coursesAndPosts.filter((i) => i.type === "Course").length;
  const noticeCount = coursesAndPosts.filter(
    (i) => i.type === "Announcement"
  ).length;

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

        {/* Campus Overview Stats */}
        <div className={styles.statsRow}>
          <div className={styles.statChip}>
            <strong>{courseCount}</strong> Active Courses
          </div>
          <div className={styles.statChip}>
            <strong>{noticeCount}</strong> Registrar Notice
          </div>
          <div className={styles.statChip}>
            <strong>{facultyList.length}</strong> Faculty Members
          </div>
          <div className={styles.statChip}>
            <strong>{progressPercent}%</strong> Enrollment Ready
          </div>
        </div>
      </section>

      {/* Course Catalog & Announcements with Live Search & Type Filter */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Course Catalog &amp; Campus Announcements
          </h2>

          <div className={styles.catalogControls}>
            <input
              type="text"
              placeholder="Search code, course, or instructor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
              aria-label="Search courses and announcements"
            />

            <div className={styles.filterPills}>
              {["All", "Course", "Announcement"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`${styles.pillBtn} ${
                    selectedType === type ? styles.pillBtnActive : ""
                  }`}
                >
                  {type === "All" ? "All" : `${type}s`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCatalog.length === 0 ? (
          <div className={styles.emptyState}>
            <p>
              No courses or announcements match{" "}
              <strong>&ldquo;{searchQuery}&rdquo;</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("All");
              }}
              className={styles.resetBtn}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredCatalog.map((item) => {
              const added = isCourseInChecklist(item);
              return (
                <article key={item.id} className={styles.card}>
                  <div>
                    <span
                      className={`${styles.badge} ${
                        item.type === "Announcement"
                          ? styles.badgeAnnouncement
                          : ""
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

                    <div className={styles.cardActions}>
                      <Link href={`/posts/${item.id}`} className={styles.button}>
                        View Details &rarr;
                      </Link>

                      {item.type === "Course" && (
                        <button
                          type="button"
                          onClick={() => handleQuickAddCourse(item)}
                          disabled={added}
                          className={`${styles.quickAddBtn} ${
                            added ? styles.quickAddDone : ""
                          }`}
                        >
                          {added ? "In Checklist ✓" : "+ Checklist"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Lifted Enrollment Checklist & Filterable Faculty Directory */}
      <section className={styles.twoColumn}>
        <div className={checklistStyles.panel}>
          <div className={checklistStyles.headerRow}>
            <h3 className={checklistStyles.title}>Enrollment Checklist</h3>
            <span className={checklistStyles.counter}>
              {completedCount}/{tasks.length} Done ({progressPercent}%)
            </span>
          </div>

          <div className={checklistStyles.progressBar}>
            <div
              className={checklistStyles.progressFill}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <form onSubmit={handleAddTask} className={checklistStyles.addForm}>
            <input
              type="text"
              placeholder="Add registration step..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className={checklistStyles.input}
            />
            <button type="submit" className={checklistStyles.addBtn}>
              Add
            </button>
          </form>

          <ul className={checklistStyles.list}>
            {tasks.map((task) => (
              <li key={task.id} className={checklistStyles.item}>
                <label className={checklistStyles.label}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span
                    className={task.completed ? checklistStyles.completed : ""}
                  >
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className={checklistStyles.deleteBtn}
                  aria-label="Remove task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>

        <FacultyDirectory />
      </section>
    </>
  );
}
