"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import StatCounter from "./StatCounter";
import MapPreview from "./MapPreview";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div>
          <span className={styles.badge}>{t.badge}</span>

          <h1 className={styles.title}>
            {t.title1}
            <br />
            {t.title2}
          </h1>

          <p className={styles.lead}>{t.lead}</p>

          <div className={styles.buttons}>
            <Link href="#" className="btn btn-primary">
              {t.report}
            </Link>
            <Link href="#" className="btn btn-outline">
              {t.viewMap}
            </Link>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>
                <StatCounter target={12480} />
              </strong>
              <span>issues reported</span>
            </div>
            <div className={styles.stat}>
              <strong>
                <StatCounter target={8915} />
              </strong>
              <span>fixed so far</span>
            </div>
            <div className={styles.stat}>
              <strong>6.2 days</strong>
              <span>average fix time</span>
            </div>
          </div>
        </div>

        <MapPreview />
      </div>
    </section>
  );
}