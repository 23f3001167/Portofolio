"use client";

import { useState } from "react";
import styles from "./AppDemo.module.css";

const spaces = ["A1", "A2", "A3", "A4", "A5", "A6"];
const occupied = new Set(["A1", "A2", "A5"]);
const firstFree = spaces.find((space) => !occupied.has(space));
const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];

function Parking() {
  const [reserved, setReserved] = useState(false);
  return (
    <div className={styles.demo}>
      <div className={styles.top}>
        <strong>Parking lot A</strong>
        <small>Sample demo</small>
      </div>
      <div className={styles.grid}>
        {spaces.map((space) => {
          const mine = reserved && space === firstFree;
          const taken = occupied.has(space);
          return (
            <span
              key={space}
              className={mine ? styles.selected : taken ? styles.taken : styles.free}
            >
              <b>{space}</b>
              <small>{mine ? "Yours" : taken ? "Taken" : "Free"}</small>
            </span>
          );
        })}
      </div>
      <div className={styles.bottom}>
        <output>{reserved ? "A3 reserved for you" : "3 of 6 spots available"}</output>
        <button onClick={() => setReserved(!reserved)}>
          {reserved ? "Release A3" : "Reserve a spot"}
        </button>
      </div>
    </div>
  );
}

function Appointments() {
  const [selected, setSelected] = useState("");
  const [booked, setBooked] = useState(false);
  return (
    <div className={styles.demo + " " + styles.clinic}>
      <div className={styles.top}>
        <strong>Clinic schedule</strong>
        <small>Sample demo</small>
      </div>
      <div className={styles.grid} role="group" aria-label="Choose a morning appointment">
        {times.map((time, i) => {
          const taken = i === 1 || i === 4;
          const active = selected === time;
          return (
            <button
              key={time}
              disabled={taken || booked}
              aria-pressed={active}
              className={active ? styles.selected : taken ? styles.taken : styles.free}
              onClick={() => setSelected(time)}
            >
              <b>{time}</b>
              <small>{taken ? "Taken" : active ? (booked ? "Booked" : "Selected") : "Free"}</small>
            </button>
          );
        })}
      </div>
      <div className={styles.bottom}>
        <output>
          {booked ? "Booked for " + selected : selected ? "Selected " + selected : "Select a time"}
        </output>
        <button
          disabled={!selected}
          onClick={() => {
            if (booked) setSelected("");
            setBooked(!booked);
          }}
        >
          {booked ? "Cancel booking" : "Book visit"}
        </button>
      </div>
    </div>
  );
}

export default function AppDemo({ kind }: { kind: "parking" | "hospital" }) {
  return kind === "parking" ? <Parking /> : <Appointments />;
}
