import {
    context,
    useContext,
    useEffect,
    useState,
    createContext,
  } from "react";

  const NotificationContext = createContext(null);

  const initialNotification = [
    {
        id: 1,
        title: "New Course Available: Advanced Algorithms",
        message: "Enroll now in CS 401 to explore advanced algorithmic techniques.",
        category: "Course Updates",
        date: "2026-12-15",
        read: false,
    },
    {
        id: 2,
        title: "Upcoming Event: Career Fair",
        message: "Join us for the annual career fair featuring top employers and internship opportunities.",
        category: "Events",
        date: "2026-12-20",
        read: false,
    },
    {
        id: 3,
        title: "System Maintenance Scheduled",
        message: "We will be performing system maintenance on Saturday, December 20th from 2:00 AM to 6:00 AM.",
        category: "System Updates",
        date: "2026-12-18",
        read: false,
    },
    {
        id: 4,
        title: "New Assignment Available: Data Structures",
        message: "Check the portal for the latest assignment on data structures.",
        category: "Course Updates",
        date: "2026-12-15",
        read: true,
    }
  ];

  const STORAGE_KEY = "campushub_notifications";

  export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState(initialNotification);
    const [hydrated, setHydrated] = useState(false);

useEffect(() => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                setNotifications(parsed);
            }
        }
    } catch (error) {
        console.error("Error occurred while hydrating notifications:", error);
    }
    setHydrated(true);
}, []);

useEffect(() => {
    if (hydrated) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notifications)
        );
    }
}, [notifications, hydrated]);

const unreadCount = notifications.filter((item) =>
!item.read).length;

const markAsRead = (id) => {
    setNotifications((previous) =>
        previous.map((item) =>
            item.id === id ? { ...item, read: true } : item
        )
    );
};

const markAllAsRead = () => {
    setNotifications((previous) =>
        previous.map((item) => ({ ...item, read: true }))
    );
};

const deleteNotification = (id) => {
    setNotifications((previous) =>
        previous.filter((item) => item.id !== id)
    );
};

return (
    <NotificationContext.Provider
        value={{
            notifications,
            unreadCount,
            markAsRead,
            markAllAsRead,
            deleteNotification
        }}
    >
        {children}
    </NotificationContext.Provider>
);
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error(
            "useNotification must be used within a NotificationProvider"
        );
    }
    return context;
}