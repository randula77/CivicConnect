import type { Metadata } from "next";
import Sidebar from "@/app/components/Dashboard/Sidebar";
import Topbar from "@/app/components/Dashboard/Topbar";
import StatCards from "@/app/components/Dashboard/StatCards";
import MyReports from "@/app/components/Dashboard/MyReports";
import Panel from "@/app/components/Dashboard/Panel";
import { myReports, stats, user } from "@/app/lib/dashboardData";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Home – CivicConnect",
};

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <Sidebar user={user} />

      <div className={styles.main}>
        <Topbar />

        <main className={styles.content}>
          <h1 className={styles.title}>Good evening, {user.firstName}</h1>
          <p className={styles.subtitle}>
            Here&apos;s what&apos;s happening around {user.town} today.
          </p>

          <StatCards stats={stats} />

          <div className={styles.columns}>
            <div className={styles.column}>
              <MyReports reports={myReports} />
              <Panel title="Recently fixed near you">
                <p className={styles.empty}>No recent fixes to show yet.</p>
              </Panel>
            </div>

            <Panel title="Near you">
              {/* TODO: replace with a real map of nearby issues */}
              <div className={styles.map} />
            </Panel>
          </div>
        </main>
      </div>
    </div>
  );
}
