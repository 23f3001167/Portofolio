import type { Project } from "@/data/projects";
import styles from "./Preview.module.css";

function FieldReview() {
  return (
    <div className={styles.field}>
      <div className={styles.report}>
        <div className={styles.row}>
          <strong>FieldSathi AI</strong>
          <small>Survey 024</small>
        </div>
        <h4>Site inspection</h4>
        <div className={styles.row}>
          Work order <span>12 panels</span>
        </div>
        <div className={styles.row}>
          Voice note <span>10 panels</span>
        </div>
        <div className={styles.flag}>Count mismatch · Review required</div>
      </div>
    </div>
  );
}

function AccuracyChart() {
  const results = [
    ["Custom CNN", 50.77],
    ["Frozen", 88.85],
    ["Fine-tuned", 93.46],
  ] as const;

  return (
    <div className={styles.accuracy}>
      <div className={styles.chart}>
        <div className={styles.row}>
          <strong>Test accuracy</strong>
          <small>260 images</small>
        </div>
        {results.map(([model, accuracy]) => (
          <div className={styles.metric} key={model}>
            <div className={styles.row}>
              {model}
              <b>{accuracy}%</b>
            </div>
            <div className={styles.track}>
              <div style={{ width: accuracy + "%" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampusWallet() {
  return (
    <div className={styles.wallet}>
      <div className={styles.screen}>
        <div className={styles.row}>
          <strong>DigiPay</strong>
          <small>Student wallet</small>
        </div>
        <div className={styles.balance}>
          Available balance<b>₹1,250.00</b>
        </div>
        <strong>Recent activity</strong>
        <div className={styles.row}>
          Campus café<span>− ₹45</span>
        </div>
        <div className={styles.row}>
          Bookstore<span>− ₹120</span>
        </div>
      </div>
    </div>
  );
}

// These visual summaries are illustrative. The classifier uses the exported test metrics.
export default function ProjectPreview({ kind }: { kind: NonNullable<Project["preview"]> }) {
  return (
    <div aria-hidden="true" className={styles.preview}>
      {kind === "field" && <FieldReview />}
      {kind === "accuracy" && <AccuracyChart />}
      {kind === "wallet" && <CampusWallet />}
    </div>
  );
}
