import type { Stat } from "@/app/lib/dashboardData";
import styles from "./StatCards.module.css";

export default function StatCards({ stats }: { stats: Stat[] }) {
  return (
    <ul className={styles.grid}>
      {stats.map((stat) => (
        <li key={stat.label} className={styles.card}>
          <p className={styles.label}>{stat.label}</p>
          <p className={styles.value}>{stat.value}</p>
          <p className={styles.note}>{stat.note}</p>
        </li>
      ))}
    </ul>
  );
}
