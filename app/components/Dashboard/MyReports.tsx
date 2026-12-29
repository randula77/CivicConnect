import type { Report } from "@/app/lib/dashboardData";
import Panel from "./Panel";
import styles from "./MyReports.module.css";

export default function MyReports({ reports }: { reports: Report[] }) {
  return (
    <Panel title="My reports">
      <ul className={styles.list}>
        {reports.map((report) => (
          <li key={report.id} className={styles.item}>
            <div className={styles.thumb} />
            <div className={styles.details}>
              <h3 className={styles.title}>{report.title}</h3>
              <p className={styles.meta}>
                {report.id} · Reported {report.reported}
              </p>
            </div>
            <div className={styles.statusCell}>
              <span className={styles.status}>{report.status}</span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
