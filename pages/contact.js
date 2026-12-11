import { useState } from "react";
import Head from "next/head";
import styles from "../styles/Contact.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    studentEmail: "",
    department: "Academic Advising",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      studentName: "",
      studentEmail: "",
      department: "Academic Advising",
      message: "",
    });
  };

  return (
    <>
      <Head>
        <title>Contact &amp; Advising | CampusHub</title>
      </Head>

      <div className={styles.formCard}>
        <h1 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>
          Contact Campus Support &amp; Advising
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
          Submit an inquiry regarding course prerequisites, registration holds,
          or faculty office hours.
        </p>

        {submitted && (
          <div className={styles.successBanner}>
            Your inquiry has been submitted to the university support desk. An
            advisor will respond within 1 business day.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="studentName">
              Full Name
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              required
              value={formData.studentName}
              onChange={handleChange}
              placeholder="e.g., Alex Morgan"
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="studentEmail">
              University Email
            </label>
            <input
              id="studentEmail"
              name="studentEmail"
              type="email"
              required
              value={formData.studentEmail}
              onChange={handleChange}
              placeholder="a.morgan@campushub.edu"
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="department">
              Office / Department
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="Academic Advising">Academic Advising</option>
              <option value="Registrar Office">Registrar Office</option>
              <option value="Computer Science Department">
                Computer Science Department
              </option>
              <option value="Technical Support">Portal Technical Support</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your advising question or registration request..."
              className={styles.textarea}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Send Request
          </button>
        </form>
      </div>
    </>
  );
}
