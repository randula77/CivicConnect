import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: 1,
    title: "Snap & pin it",
    text: "Add a photo and drop a pin. Takes under a minute.",
    color: "green",
  },
  {
    number: 2,
    title: "We route it",
    text: "It goes straight to the right council or department.",
    color: "yellow",
  },
  {
    number: 3,
    title: "Track to fixed",
    text: "Get updates at each step, with before and after photos.",
    color: "green",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        {steps.map((step) => (
          <div key={step.number} className={styles.card}>
            <span className={`${styles.num} ${styles[step.color]}`}>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}