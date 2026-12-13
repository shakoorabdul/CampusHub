
import { useState } from "react";
import styles from "../styles/CourseSchedule.module.css";

const initialSchedule = [
  {
    id: 1,
    course: "Introduction to Computer Science",
    code: "CS 101",
    day: "Monday",
    time: "9:00 AM - 10:30 AM",
    location: "Room 101",
  },
  {
    id: 2,
    course: "Calculus II",
    code: "MATH 201",
    day: "Tuesday",
    time: "11:00 AM - 12:30 PM",
    location: "Room 202",
  },
  {
    id: 3,
    course: "World History",
    code: "HIST 150",
    day: "Wednesday",
    time: "1:00 PM - 2:30 PM",
    location: "Room 303",
  },
  {
    id: 4,
    course: "Database Management",
    code: "CS 220",
    day: "Thursday",
    time: "10:00 AM - 11:30 AM",
    location: "Room 404",
  },
  {
    id: 5,
    course: "Statistics",
    code: "MATH 250",
    day: "Friday",
    time: "2:00 PM - 3:30 PM",
    location: "Room 505",
  },
];

export default function CourseSchedule() {
  const [schedule] = useState(initialSchedule);
  const [selectedDay, setSelectedDay] = useState("All");

  const days = [
    "All",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];

  const filteredSchedule =
    selectedDay === "All"
      ? schedule
      : schedule.filter(
          (item) => item.day.toLowerCase() === selectedDay.toLowerCase()
        );

  return (
    <section className={styles.schedule}>
      <h2>Course Schedule</h2>
      <p>View your weekly course schedule for the current semester.</p>

      <div className={styles.dayFilter}>
        {days.map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => setSelectedDay(day)}
            className={selectedDay === day ? styles.active : ""}
          >
            {day}
          </button>
        ))}
      </div>

      <div className={styles.scheduleList}>
        {filteredSchedule.length > 0 ? (
          filteredSchedule.map((item) => (
            <article key={item.id} className={styles.course}>
              <h3>{item.course}</h3>
              <p><strong>Course Code:</strong> {item.code}</p>
              <p><strong>Day:</strong> {item.day}</p>
              <p><strong>Time:</strong> {item.time}</p>
              <p><strong>Location:</strong> {item.location}</p>
            </article>
          ))
        ) : (
          <p>No courses scheduled for {selectedDay}.</p>
        )}
      </div>
    </section>
  );
}
