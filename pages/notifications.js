import Head from "next/head";
import { useNotification } from "../components/NotificationContext";
import styles from "../styles/Notifications.module.css";

export default function NotificationsPage() {
    const {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
    } = useNotification();

    return (
        <>
            <Head>
                <title>Notifications | CampusHub</title>
            </Head>

            <section className={styles.panel}>
                <div className={styles.header}>
                    <div>
                        <h1>Notifications</h1>
                        <p>Stay updated with your university activities.</p>
                    </div>

                    <span>{unreadCount} Unread</span>
                </div>

                <div className={styles.actions}>
                    <h2>All Notifications</h2>

                    <button
                        type="button"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0}
                    >
                        Mark All as Read
                    </button>
                </div>

                <div className={styles.list}>
                    {notifications.length > 0 ? (
                        notifications.map((item) => (
                            <article
                                key={item.id}
                                className={`${styles.card} ${!item.read ? styles.unread : ""
                                    }`}
                            >
                                <div className={styles.cardHeader}>
                                    <div>
                                        <h3>{item.title}</h3>
                                        <span>{item.category}</span>
                                    </div>

                                    {!item.read && (
                                        <span className={styles.new}>Unread</span>
                                    )}
                                </div>

                                <p>{item.message}</p>
                                <small>{item.date}</small>

                                <div className={styles.cardActions}>
                                    {!item.read && (
                                        <button
                                            type="button"
                                            onClick={() => markAsRead(item.id)}
                                        >
                                            Mark as Read
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() => deleteNotification(item.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))
                    ) : (
                        <p className={styles.empty}>
                            No notifications available.
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}
