import Link from "next/link";
import { useRouter } from "next/router";
import NotificationBell from "./NotificationBell";
import styles from "../styles/Layout.module.css";

export default function Navbar() {
  const router = useRouter();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/academic-details", label: "Academic Details" },
    { href: "/planner", label: "Planner" },
    { href: "/library", label: "Library" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.brand}>
        <span>CampusHub</span>
        <span className={styles.brandBadge}>Portal</span>
      </Link>

      <ul className={styles.navLinks}>
        {navItems.map((item) => {
          const isActive = router.pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.navLink} ${
                  isActive ? styles.activeLink : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <NotificationBell />
    </nav>
  );
}
