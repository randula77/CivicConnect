import Link from "next/link";
import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <input
        type="search"
        aria-label="Search issues, roads, projects"
        placeholder="⌕ Search issues, roads, projects…"
        className={styles.search}
      />

      <div className={styles.actions}>
        <button type="button" className={styles.bell} aria-label="Notifications">
          <span aria-hidden="true">🔔</span>
        </button>
        <Link href="#" className={`btn btn-primary ${styles.report}`}>
          + Report an issue
        </Link>
      </div>
    </header>
  );
}
