
import { useState } from "react";
import styles from "../styles/AcademicProgress.module.css";

export default function AcademicProgress() {
    const [completedCredits, setCompletedCredits] = useState(30);
    const [totalCredits] = useState(120);

    const progress = (completedCredits / totalCredits) * 100;

    return (
        <section className={styles.panel}>
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Academic Progress</h2>
                    <p className={styles.description}>
                        Track your academic progress towards graduation.
                    </p>
                </div>

                <span className={styles.status}>In Progress</span>
            </div>

            <div className={styles.stats}>
                <div className={styles.statCard}>
                    <span>Completed Credits</span>
                    <strong>{completedCredits}</strong>
                </div>

                <div className={styles.statCard}>
                    <span>Total Credits Required</span>
                    <strong>{totalCredits}</strong>
                </div>

                <div className={styles.statCard}>
                    <span>Remaining Credits</span>
                    <strong>{totalCredits - completedCredits}</strong>
                </div>
            </div>

            <div className={styles.progressSection}>
                <h3 className={styles.progressTitle}>
                    Degree Completion Progress
                </h3>

                <div className={styles.progressInfo}>
                    <span>{completedCredits} / {totalCredits} Credits</span>
                    <strong>{progress.toFixed(1)}%</strong>
                </div>

                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <button
                className={styles.button}
                onClick={() =>
                    setCompletedCredits((previous) =>
                        Math.min(previous + 3, totalCredits)
                    )
                }
                disabled={completedCredits === totalCredits}
            >
                Add 3 Credits
            </button>
            <button
                className={styles.button}
                onClick={() =>
                    setCompletedCredits((previous) =>
                        Math.max(previous - 3, 0)
                    )
                }
                disabled={completedCredits === 0}
            >
                Reduce 3 Credits
            </button>
        </section>
    );
}
