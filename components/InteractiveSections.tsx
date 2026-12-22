"use client";

import Link from "next/link";
import { useState } from "react";
import { experience, profile, skills } from "@/data/profile";

export function Experience() {
  const [selected, setSelected] = useState(0);
  const job = experience[selected];
  return (
    <div className="history">
      <div className="roles" role="group" aria-label="Employers">
        {experience.map(({ company, dates }, i) => (
          <button aria-pressed={selected === i} key={company} onClick={() => setSelected(i)}>
            <strong>{company}</strong>
            <small>{dates}</small>
          </button>
        ))}
      </div>
      <div className="job panel" aria-live="polite">
        <p className="category">{job.company}</p>
        <h3>{job.position}</h3>
        <div className="date">{job.dates}</div>
        <p>{job.description}</p>
        <div className="tags">
          {job.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        {job.company === "SRM University-AP" && (
          <Link className="text-link" href="/projects/redrvfl">
            Read the research proposal
          </Link>
        )}
      </div>
    </div>
  );
}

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
