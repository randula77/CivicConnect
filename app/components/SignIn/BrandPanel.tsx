import Link from "next/link";
import styles from "./BrandPanel.module.css";

type BrandPanelProps = {
  /** Show only the short quote, without its author or the stats. */
  compact?: boolean;
};

export default function BrandPanel({ compact = false }: BrandPanelProps) {
  return (
    <aside className={styles.panel}>
      <Link href="/" className={styles.logo}>
        <span className={styles.logoIcon}>C</span>
        CivicConnect
      </Link>

      <div className={styles.bottom}>
        <h2 className={styles.heading}>
          Your voice can shape
          <br />
          your community.
        </h2>

        <blockquote className={styles.quote}>
          <p>
            “I reported the broken streetlight near my children&apos;s school.
            {!compact && " It was fixed in 4 days."}”
          </p>
          {!compact && <cite>— Dilani, Matara</cite>}
        </blockquote>

        {!compact && (
          <div className={styles.stats}>
            <div>
              <strong>8,915</strong>
              <span>issues fixed</span>
            </div>
            <div>
              <strong>142</strong>
              <span>local authorities</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}