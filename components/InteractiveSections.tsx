"use client";

import { useState } from "react";
import { profile, skills } from "@/data/profile";

export function Skills() {
  const [term, setTerm] = useState("");
  const [group, setGroup] = useState("All");
  const matches = skills
    .filter(([name]) => group === "All" || group === name)
    .map(([name, items]) => ({
      name,
      items: items
        .split(", ")
        .filter((item) => (name + " " + item).toLowerCase().includes(term.toLowerCase().trim())),
    }))
    .filter(({ items }) => items.length);
  return (
    <>
      <div className="filters">
        <div role="group" aria-label="Filter skills">
          {["All", ...skills.map(([name]) => name)].map((name) => (
            <button key={name} aria-pressed={name === group} onClick={() => setGroup(name)}>
              {name}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search skills"
          placeholder="Search skills"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>
      <div className="skill-grid" aria-live="polite">
        {matches.map(({ name, items }) => (
          <article className="panel" key={name}>
            <h3>{name}</h3>
            <div className="tags">
              {items.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
        {!matches.length && (
          <p>
            No matching skills{" "}
            <button
              className="text-link"
              onClick={() => {
                setTerm("");
                setGroup("All");
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </div>
    </>
  );
}

export function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  return (
    <button
      className="text-link"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setLabel("Copied");
        } catch {
          setLabel("Select the address to copy");
        }
        window.setTimeout(() => setLabel("Copy email"), 2500);
      }}
    >
      {label}
    </button>
  );
}
