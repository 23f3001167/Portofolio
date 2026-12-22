"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { CopyEmail } from "./InteractiveSections";

const stages = [
  [
    "Inputs",
    "Two views of the same series",
    "The model keeps the original observations and passes a second copy through an LSTM to capture patterns over time",
  ],
  [
    "Attention",
    "Learning which features matter",
    "The proposed attention layer weights the raw observations and the LSTM features before combining them. This preserves the direct path from the input to the output",
  ],
  [
    "Forecast",
    "From features to a prediction",
    "Ridge regression fits the final forecast to the combined features. Testing both models on the same time windows would show whether attention improves accuracy",
  ],
];

export function ResearchGuide() {
  const [step, select] = useState(0);
  return (
    <div className="guide">
      <div role="group" aria-label="Explore the proposed model">
        {stages.map(([name], i) => (
          <button key={name} aria-pressed={step === i} onClick={() => select(i)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3>{stages[step][1]}</h3>
        <p>{stages[step][2]}</p>
      </div>
    </div>
  );
}

export function Contact() {
  const [topic, choose] = useState("Engineering opportunity");
  return (
    <section id="contact" className="block">
      <div>
        <h2>Get in touch</h2>
        <p>
          I’m open to engineering roles, research collaborations and conversations about my projects
        </p>
        <div className="links">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <CopyEmail />
        </div>
        <div className="links">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.cv} download>
            Download CV
          </a>
          <a href={profile.resume} download>
            Download résumé
          </a>
        </div>
      </div>
      <div className="compose">
        <label htmlFor="topic">What would you like to discuss?</label>
        <select id="topic" value={topic} onChange={(e) => choose(e.target.value)}>
          {[
            "Engineering opportunity",
            "Research collaboration",
            "Project enquiry",
            "General introduction",
          ].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <a
          className="primary"
          href={"mailto:" + profile.email + "?subject=" + encodeURIComponent(topic)}
        >
          Open email draft
        </a>
      </div>
    </section>
  );
}
