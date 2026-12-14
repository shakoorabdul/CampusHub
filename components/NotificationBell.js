import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useNotification } from "./NotificationContext";
import styles from "../styles/NotificationBell.module.css";

export default function NotificationBell() {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const {
        notifications,
        unreadCount,
        markAllAsRead,
        markAsRead,
        deleteNotification, 
    } = useNotification();

    const recentNotifications = [...notifications].sort((a, b) => b.id - a.id).slice(0, 3);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        const handleEscKey = (event) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscKey);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscKey);
        };
    }, [notifications]);

    return (
        <div className={styles.container} ref={dropdownRef}>
            <button
                type="button"
                className={styles.bellButton}
                onClick={() => setOpen((previous) => !previous)}
                aria-label={`Notifications ${unreadCount} unread`}
                aria-expanded={open}
                aria-controls="notification-dropdown"
            >
                <span aria-hidden="true">🔔</span>
                {unreadCount > 0 && (
                    <span className={styles.badge}>
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>
            {open && (
                <div
                    className={styles.dropdown}
                    id="notification-dropdown"
                    role="region"
                    aria-label="Notifications"
                >
                    <div className={styles.header}>
                        <div>
                            <h3>Notifications</h3>
                            <span>{unreadCount} unread</span>
                        </div>
                        <button
                            type="button"
                            className={styles.closeButton}
                            onClick={() => setOpen(false)}
                            aria-label="Close notifications"
                        >
                            &times;
                        </button>
                    </div>
                    {unreadCount > 0 && (
                        <button
                            type="button"
                            className={styles.markAll}
                            onClick={markAllAsRead}
                        >
                            Mark All as Read
                        </button>
                    )}
                    <div className={styles.notificationsList}>
                        {recentNotifications.length > 0 ? (
                            recentNotifications.map((item) => (
                                <article
                                    key={item.id}
                                    className={`${styles.notification} ${
                                        !item.read ? styles.unread : ""
                                    }`}
                                >
                                    <div className={styles.notificationTop}>
                                        <strong>{item.title}</strong>
                                        {!item.read && (
                                            <span className={styles.newBadge}>
                                                New
                                            </span>
                                        )}
                                    </div>

                                    <p>{item.message}</p>
                                    <span className={styles.date}>
                                        {item.date}
                                    </span>

                                    {!item.read && (
                                        <button
                                            type="button"
                                            className={styles.readButton}
                                            onClick={() => markAsRead(item.id)}
                                        >
                                            Mark as Read
                                        </button>
                                    )}
                                </article>
                            ))
                        ) : (
                            <p className={styles.empty}>
                                No notifications
                            </p>
                        )}
                    </div>

                <Link 
                    href="/notifications"
                    className={styles.seeAll}
                    onClick={() => setOpen(false)}
                >
                    See All Notifications
                </Link>
            </div>
        )}
    </div>
    );
}