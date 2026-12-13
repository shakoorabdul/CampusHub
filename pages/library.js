import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Library.module.css";

const LIBRARY_STORAGE_KEY = "campushub_library_activity";
const CHECKLIST_STORAGE_KEY = "campushub_enrollment_checklist";

const INITIAL_BOOKS = [
  {
    id: "bk-101",
    title: "Algorithms & Data Structures in Practice",
    author: "Dr. Elena Vance",
    courseCode: "CS 301",
    category: "Computer Science",
    location: "Floor 2 • Shelf B-14",
    totalCopies: 3,
    availableCopies: 2,
  },
  {
    id: "bk-102",
    title: "Modern React & Next.js Front-End Architecture",
    author: "Prof. Marcus Reid",
    courseCode: "WEB 402",
    category: "Web & Database",
    location: "Floor 3 • Tech Reserve R-04",
    totalCopies: 4,
    availableCopies: 3,
  },
  {
    id: "bk-103",
    title: "Relational Database Design & SQL Tuning",
    author: "Dr. Priya Nair",
    courseCode: "DB 315",
    category: "Web & Database",
    location: "Floor 2 • Shelf D-08",
    totalCopies: 2,
    availableCopies: 1,
  },
  {
    id: "bk-104",
    title: "Discrete Mathematics & Logic Workbook",
    author: "Prof. Samuel Brooks",
    courseCode: "MATH 210",
    category: "Study Guides",
    location: "Floor 1 • Course Reserves A-02",
    totalCopies: 2,
    availableCopies: 0,
  },
  {
    id: "bk-105",
    title: "Clean Code & Software Testing Handbook",
    author: "Dr. Hannah Kim",
    courseCode: "CS 301",
    category: "Computer Science",
    location: "Floor 3 • Shelf C-19",
    totalCopies: 3,
    availableCopies: 2,
  },
];

const STUDY_ROOMS = [
  {
    id: "rm-a",
    name: "Pod A • Quiet Solo & Pair Booth",
    floor: "2nd Floor North",
    capacity: "1–2 Students",
    equipment: "Dual Monitor + Whiteboard",
  },
  {
    id: "rm-b",
    name: "Room 304 • Team Project Studio",
    floor: "3rd Floor Media Wing",
    capacity: "3–6 Students",
    equipment: "55\" Screen + HDMI + Glass Board",
  },
  {
    id: "rm-c",
    name: "Pod C • Silent Exam Prep Room",
    floor: "1st Floor East",
    capacity: "1–4 Students",
    equipment: "Power Outlets + Acoustic Walls",
  },
];

const TIME_SLOTS = [
  "09:00 AM – 11:00 AM",
  "11:00 AM – 01:00 PM",
  "01:00 PM – 03:00 PM",
  "03:00 PM – 05:00 PM",
  "05:00 PM – 07:00 PM",
];

function readChecklistTasks() {
  const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function addTaskToChecklist(taskText) {
  const existing = readChecklistTasks();
  const duplicate = existing.some(
    (t) => t.text.toLowerCase() === taskText.toLowerCase()
  );
  if (duplicate) return false;

  const updated = [
    ...existing,
    { id: Date.now(), text: taskText, completed: false },
  ];
  localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(updated));
  return true;
}

function BookCard({ book, isHeld, remaining, onToggleHold, onAddToChecklist }) {
  return (
    <article className={styles.bookCard}>
      <div className={styles.bookTop}>
        <div>
          <span className={styles.courseTag}>
            {book.courseCode} &bull; {book.category}
          </span>
          <h3 className={styles.bookTitle}>{book.title}</h3>
          <p className={styles.bookMeta}>
            By {book.author} &bull; {book.location}
          </p>
        </div>

        <span
          className={`${styles.stockBadge} ${
            remaining > 0 ? styles.inStock : styles.outStock
          }`}
        >
          {remaining > 0
            ? `${remaining} of ${book.totalCopies} Available`
            : "Checked Out"}
        </span>
      </div>

      <div className={styles.bookActions}>
        <button
          type="button"
          onClick={() => onToggleHold(book)}
          disabled={!isHeld && remaining === 0}
          className={`${styles.holdBtn} ${isHeld ? styles.releaseBtn : ""}`}
        >
          {isHeld ? "Release Hold" : remaining > 0 ? "Place Hold" : "Unavailable"}
        </button>

        {isHeld && (
          <button
            type="button"
            onClick={() => onAddToChecklist(book)}
            className={styles.checklistBtn}
          >
            + Add Pickup to Checklist
          </button>
        )}
      </div>
    </article>
  );
}

function ReservationItem({ booking, onCancel }) {
  return (
    <li className={styles.reservationItem}>
      <div>
        <div className={styles.resRoom}>{booking.roomName}</div>
        <div className={styles.resMeta}>
          {booking.slot} &bull; {booking.floor}
        </div>
        <div className={styles.resNote}>{booking.label}</div>
      </div>
      <button
        type="button"
        onClick={() => onCancel(booking.id)}
        className={styles.cancelBtn}
      >
        Cancel
      </button>
    </li>
  );
}

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const [heldBookIds, setHeldBookIds] = useState([]);
  const [roomBookings, setRoomBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState(STUDY_ROOMS[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [studentGroupLabel, setStudentGroupLabel] = useState("");
  const [formError, setFormError] = useState("");

  const [bannerMessage, setBannerMessage] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.heldBookIds)) setHeldBookIds(parsed.heldBookIds);
        if (Array.isArray(parsed.roomBookings)) setRoomBookings(parsed.roomBookings);
      } catch {
        setHeldBookIds([]);
        setRoomBookings([]);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        LIBRARY_STORAGE_KEY,
        JSON.stringify({ heldBookIds, roomBookings })
      );
    }
  }, [heldBookIds, roomBookings, hydrated]);

  const filteredBooks = INITIAL_BOOKS.filter((book) => {
    const isHeldByUser = heldBookIds.includes(book.id);
    const currentAvailable = isHeldByUser
      ? Math.max(0, book.availableCopies - 1)
      : book.availableCopies;

    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;

    const matchesAvailability = !onlyAvailable || currentAvailable > 0;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === "" ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.courseCode.toLowerCase().includes(q);

    return matchesCategory && matchesAvailability && matchesSearch;
  });

  const handleToggleHold = (book) => {
    const alreadyHeld = heldBookIds.includes(book.id);

    if (alreadyHeld) {
      setHeldBookIds((prev) => prev.filter((id) => id !== book.id));
      setBannerMessage(`Released hold on "${book.title}".`);
      return;
    }

    if (book.availableCopies <= 0) return;

    setHeldBookIds((prev) => [...prev, book.id]);
    setBannerMessage(
      `Hold placed for "${book.title}" (${book.location}). Ready for pickup at the main desk.`
    );
  };

  const handleAddHoldToChecklist = (book) => {
    const taskText = `Pick up library reserve: ${book.title} (${book.courseCode})`;
    const added = addTaskToChecklist(taskText);

    if (!added) {
      setBannerMessage(`"${book.title}" is already in your Enrollment Checklist.`);
      return;
    }

    setBannerMessage(
      `Added pickup reminder for "${book.title}" to your Enrollment Checklist.`
    );
  };

  const handleGroupLabelChange = (e) => {
    const value = e.target.value;
    setStudentGroupLabel(value);
    if (value.trim().length > 60) {
      setFormError("Study purpose or group name must be 60 characters or fewer.");
    } else {
      setFormError("");
    }
  };

  const handleBookRoom = (e) => {
    e.preventDefault();
    const trimmedLabel = studentGroupLabel.trim();

    if (trimmedLabel.length > 60) {
      setFormError("Study purpose or group name must be 60 characters or fewer.");
      return;
    }

    const roomObj = STUDY_ROOMS.find((r) => r.id === selectedRoomId);
    if (!roomObj) return;

    const alreadyBooked = roomBookings.some(
      (b) => b.roomId === selectedRoomId && b.slot === selectedSlot
    );

    if (alreadyBooked) {
      setFormError(
        `${roomObj.name} is already booked for ${selectedSlot}. Choose another slot or room.`
      );
      return;
    }

    const newBooking = {
      id: Date.now(),
      roomId: roomObj.id,
      roomName: roomObj.name,
      floor: roomObj.floor,
      slot: selectedSlot,
      label: trimmedLabel || "Individual / Group Study",
    };

    setFormError("");
    setRoomBookings((prev) => [newBooking, ...prev]);
    setStudentGroupLabel("");
    setBannerMessage(`Reserved ${roomObj.name} for ${selectedSlot}.`);
  };

  const handleCancelBooking = (bookingId) => {
    setRoomBookings((prev) => prev.filter((b) => b.id !== bookingId));
    setBannerMessage("Study room reservation cancelled.");
  };

  const totalAvailableCopies = INITIAL_BOOKS.reduce((sum, book) => {
    const held = heldBookIds.includes(book.id) ? 1 : 0;
    return sum + Math.max(0, book.availableCopies - held);
  }, 0);

  return (
    <>
      <Head>
        <title>Campus Library &amp; Study Rooms | CampusHub</title>
      </Head>

      <section className={styles.hero}>
        <div>
          <h1 className={styles.heroTitle}>Campus Library &amp; Study Hub</h1>
          <p className={styles.heroSubtitle}>
            Search course reserve textbooks, place instant pickup holds, and
            book quiet study rooms across the library floors.
          </p>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <span className={styles.statNum}>{totalAvailableCopies}</span>
            <span className={styles.statLabel}>Copies Ready</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>{heldBookIds.length}</span>
            <span className={styles.statLabel}>My Holds</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>{roomBookings.length}</span>
            <span className={styles.statLabel}>Room Bookings</span>
          </div>
        </div>
      </section>

      {bannerMessage && (
        <div className={styles.alertBanner}>
          <span>{bannerMessage}</span>
          <button
            type="button"
            onClick={() => setBannerMessage("")}
            className={styles.dismissBtn}
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      )}

      <div className={styles.mainGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2 className={styles.panelTitle}>Course Reserves &amp; Catalog</h2>
              <p className={styles.panelHint}>
                Filter by subject or course code and reserve copies for pickup.
              </p>
            </div>
          </div>

          <div className={styles.filterBar}>
            <input
              type="text"
              placeholder="Search title, author, or course (e.g. CS 301)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />

            <div className={styles.pillRow}>
              {["All", "Computer Science", "Web & Database", "Study Guides"].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`${styles.pill} ${
                      selectedCategory === cat ? styles.pillActive : ""
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              <span>Show available copies only</span>
            </label>
          </div>

          {filteredBooks.length === 0 ? (
            <div className={styles.emptyBox}>
              <p>No library books match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setOnlyAvailable(false);
                }}
                className={styles.resetBtn}
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className={styles.bookList}>
              {filteredBooks.map((book) => {
                const isHeld = heldBookIds.includes(book.id);
                const remaining = isHeld
                  ? Math.max(0, book.availableCopies - 1)
                  : book.availableCopies;

                return (
                  <BookCard
                    key={book.id}
                    book={book}
                    isHeld={isHeld}
                    remaining={remaining}
                    onToggleHold={handleToggleHold}
                    onAddToChecklist={handleAddHoldToChecklist}
                  />
                );
              })}
            </div>
          )}
        </section>

        <div>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Book a Study Room</h2>
            <p className={styles.panelHint}>
              Reserve a 2-hour study pod for solo review or group coding.
            </p>

            <form onSubmit={handleBookRoom} className={styles.bookingForm}>
              <label className={styles.fieldLabel}>
                Select Study Room
                <select
                  value={selectedRoomId}
                  onChange={(e) => {
                    setSelectedRoomId(e.target.value);
                    setFormError("");
                  }}
                  className={styles.selectInput}
                >
                  {STUDY_ROOMS.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} ({room.capacity})
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.fieldLabel}>
                Time Slot (Today)
                <select
                  value={selectedSlot}
                  onChange={(e) => {
                    setSelectedSlot(e.target.value);
                    setFormError("");
                  }}
                  className={styles.selectInput}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.fieldLabel}>
                Study Purpose / Group Name (Optional)
                <input
                  type="text"
                  placeholder="e.g., CPAN 144 Group Project"
                  value={studentGroupLabel}
                  onChange={handleGroupLabelChange}
                  className={styles.textInput}
                />
              </label>

              {formError && <p className={styles.errorText}>{formError}</p>}

              <button type="submit" className={styles.bookRoomBtn}>
                Confirm Room Booking
              </button>
            </form>
          </section>

          <section className={`${styles.panel} ${styles.topGap}`}>
            <div className={styles.subHeader}>
              <h2 className={styles.panelTitle}>My Study Reservations</h2>
              <Link href="/" className={styles.homeLink}>
                View Checklist &rarr;
              </Link>
            </div>

            {roomBookings.length === 0 ? (
              <p className={styles.emptySmall}>
                No study rooms booked yet. Use the form above to reserve a slot.
              </p>
            ) : (
              <ul className={styles.reservationList}>
                {roomBookings.map((booking) => (
                  <ReservationItem
                    key={booking.id}
                    booking={booking}
                    onCancel={handleCancelBooking}
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
