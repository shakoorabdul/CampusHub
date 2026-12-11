import { useState, useEffect } from "react";
import styles from "../styles/Checklist.module.css";

const DEFAULT_TASKS = [
  { id: 1, text: "Verify prerequisite clearances for CS 301", completed: true },
  { id: 2, text: "Meet with Academic Advisor for Fall sign-off", completed: false },
  { id: 3, text: "Confirm tuition & financial aid hold status", completed: false },
  { id: 4, text: "Submit lab section preferences for WEB 402", completed: false },
];

const STORAGE_KEY = "campushub_enrollment_checklist";

export default function EnrollmentChecklist() {
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [newTask, setNewTask] = useState("");
  const [hydrated, setHydrated] = useState(false);

  // Load saved checklist state from localStorage on client mount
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

  // Persist changes to localStorage whenever tasks update
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, hydrated]);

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

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className={styles.panel}>
      <div className={styles.headerRow}>
        <h3 className={styles.title}>Enrollment Checklist</h3>
        <span className={styles.counter}>
          {completedCount}/{tasks.length} Done ({progressPercent}%)
        </span>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <form onSubmit={handleAddTask} className={styles.addForm}>
        <input
          type="text"
          placeholder="Add registration step..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.addBtn}>
          Add
        </button>
      </form>

      <ul className={styles.list}>
        {tasks.map((task) => (
          <li key={task.id} className={styles.item}>
            <label className={styles.label}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span className={task.completed ? styles.completed : ""}>
                {task.text}
              </span>
            </label>
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className={styles.deleteBtn}
              aria-label="Remove task"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
