import styles from "./MapPreview.module.css";

const roads = [
  { type: "h", style: { top: "22%" } },
  { type: "h", style: { top: "46%", left: "15%" } },
  { type: "h", style: { top: "66%" } },
  { type: "v", style: { left: "37%" } },
  { type: "v", style: { left: "72%" } },
];

const pins = [
  { color: "yellow", left: "30%", top: "15%" },
  { color: "yellow", left: "82%", top: "25%" },
  { color: "green", left: "50%", top: "32%" },
  { color: "dark", left: "65%", top: "47%" },
  { color: "green", left: "87%", top: "63%" },
];

export default function MapPreview() {
  return (
    <div className={styles.card}>
      <div className={styles.map}>
        <div className={styles.water} />

        {roads.map((road, i) => (
          <div
            key={i}
            className={`${styles.road} ${road.type === "h" ? styles.roadH : styles.roadV}`}
            style={road.style}
          />
        ))}

        {pins.map((pin, i) => (
          <span
            key={i}
            className={`${styles.pin} ${styles[pin.color]}`}
            style={{ left: pin.left, top: pin.top, animationDelay: `${i * 0.1}s` }}
          />
        ))}

        <div className={styles.issueCard}>
          <div className={styles.thumb} />
          <div>
            <span className={styles.status}>In progress</span>
            <h3>Pothole on Galle Road</h3>
            <p>Colombo 03 · 214 supporters</p>
          </div>
        </div>
      </div>
    </div>
  );
}