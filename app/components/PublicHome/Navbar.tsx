"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import type { Lang } from "@/app/lib/translations";
import styles from "./Navbar.module.css";

const languages: { code: Lang; label: string }[] = [
  { code: "si", label: "සි" },
  { code: "ta", label: "த" },
  { code: "en", label: "EN" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  return (
    <header className={`${styles.navbar} ${menuOpen ? styles.open : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>C</span>
          CivicConnect
        </Link>

        <nav className={styles.links}>
          <Link href="#">Explore issues</Link>
          <Link href="#">Map</Link>
          <Link href="#">Projects</Link>
          <Link href="#how">How it works</Link>
        </nav>

        <div className={styles.actions}>
          <div className={styles.langSwitch}>
            {languages.map((item, index) => (
              <span key={item.code} className={styles.langItem}>
                {index > 0 && <span className={styles.divider}>|</span>}
                <button
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={lang === item.code ? styles.active : ""}
                >
                  {item.label}
                </button>
              </span>
            ))}
          </div>
          <Link href="/signin" className="btn btn-outline btn-sm">
            {t.signIn}
          </Link>
          <Link href="#" className="btn btn-primary btn-sm">
            {t.report}
          </Link>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}