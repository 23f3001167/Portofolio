"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import styles from "./Preview.module.css";

function FieldReview() {
  const [panels, setPanels] = useState(10);
  const match = panels === 12;
  return (
    <>
      <div className={styles.row}>
        <b>Solar survey</b>
        <small>Sample</small>
      </div>
      <p>Work order requires 12 panels</p>
      <label className={styles.row}>
        Recorded: {panels}
        <input
          type="range"
          min="8"
          max="16"
          value={panels}
          onChange={(e) => setPanels(Number(e.target.value))}
          aria-label="Recorded panel count"
        />
      </label>
      <output className={match ? styles.ok : styles.notice}>
        {match
          ? "Counts match"
          : Math.abs(12 - panels) +
            " " +
            (panels === 11 || panels === 13 ? "panel" : "panels") +
            (panels > 12 ? " over" : " short") +
            " · Review"}
      </output>
    </>
  );
}

const scores = [
  { label: "Custom CNN", score: 50.77 },
  { label: "Frozen MobileNetV2", score: 88.85 },
  { label: "Fine-tuned MobileNetV2", score: 93.46 },
];
function AccuracyChart() {
  const [selected, setSelected] = useState(2);
  return (
    <>
      <div className={styles.row}>
        <b>Test accuracy</b>
        <small>260 images</small>
      </div>
      <select
        aria-label="Classification model"
        value={selected}
        onChange={(e) => setSelected(Number(e.target.value))}
      >
        {scores.map((s, i) => (
          <option key={s.label} value={i}>
            {s.label}
          </option>
        ))}
      </select>
      <div className={styles.track}>
        <div style={{ width: scores[selected].score + "%" }} />
      </div>
      <output className={styles.ok}>{scores[selected].score}% accuracy</output>
    </>
  );
}

function CampusWallet() {
  const [spent, setSpent] = useState(0);
  const balance = 1250 - spent;
  return (
    <>
      <div className={styles.row}>
        <b>Student wallet</b>
        <small>Simulation</small>
      </div>
      <output className={styles.amount}>₹{balance.toLocaleString("en-IN")}</output>
      <div className={styles.buy}>
        <button disabled={balance < 45} onClick={() => setSpent((s) => s + 45)}>
          Café ₹45
        </button>
        <button disabled={balance < 120} onClick={() => setSpent((s) => s + 120)}>
          Book ₹120
        </button>
        <button onClick={() => setSpent(0)} disabled={spent === 0}>
          Reset
        </button>
      </div>
      <small>
        {balance < 45
          ? "Insufficient balance · Reset to try again"
          : "Total spent ₹" + spent.toLocaleString("en-IN")}
      </small>
    </>
  );
}

export default function ProjectPreview({ kind }: { kind: NonNullable<Project["preview"]> }) {
  return (
    <div className={styles.preview}>
      {kind === "field" ? (
        <FieldReview />
      ) : kind === "accuracy" ? (
        <AccuracyChart />
      ) : (
        <CampusWallet />
      )}
    </div>
  );
}
