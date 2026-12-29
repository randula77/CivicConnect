"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Sidebar.module.css";

// Links marked "#" are placeholders until those pages are built.
const sections = [
  {
    title: "Menu",
    items: [
      { label: "Home", href: "/dashboard", icon: "M3 11 12 3l9 8M5 9.5V21h14V9.5" },
      { label: "Explore issues", href: "#", icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l5 5" },
      { label: "Map", href: "#", icon: "M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12ZM12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" },
      { label: "My reports", href: "#", icon: "M6 3h9l4 4v14H6ZM9 11h7M9 15h7" },
      { label: "Projects", href: "#", icon: "M3 6h6l2 2h10v11H3Z" },
      { label: "Community", href: "#", icon: "M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 5a3 3 0 0 1 0 6M18 14.5c2 .8 3 2.8 3 5.5" },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Notifications", href: "#", icon: "M6 17V11a6 6 0 1 1 12 0v6l2 1H4ZM10 21h4" },
      { label: "Profile & settings", href: "#", icon: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c0-4 3.5-6 8-6s8 2 8 6" },
    ],
  },
];

type SidebarProps = {
  user: { firstName: string; lastName: string; town: string; district: string };
};

export default function Sidebar({ user }: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${menuOpen ? styles.open : ""}`}>
      <div className={styles.header}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>C</span>
          CivicConnect
        </Link>
        <button
          type="button"
          className={styles.menuToggle}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="dashboard-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      <div id="dashboard-menu" className={styles.menu}>
        <nav aria-label="Dashboard">
          {sections.map((section) => (
            <div key={section.title} className={styles.section}>
              <p className={styles.sectionTitle}>{section.title}</p>
              {section.items.map((item) => {
                const active = item.href === "/dashboard";
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`${styles.link} ${active ? styles.active : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
                      <path d={item.icon} />
                    </svg>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className={styles.profile}>
          <span className={styles.avatar} aria-hidden="true">
            {user.firstName[0]}
            {user.lastName[0]}
          </span>
          <div>
            <p className={styles.name}>
              {user.firstName} {user.lastName}
            </p>
            <p className={styles.place}>
              {user.town} · {user.district}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
