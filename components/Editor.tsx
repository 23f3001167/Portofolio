"use client";

import { useState } from "react";
import { profile, experience, education } from "@/data/profile";
import { projects } from "@/data/projects";

type Line = { key: string; value: string; type?: "code" | "keyword" };
const data: Record<string, { lang: string; lines: Line[]; href: string; link: string }> = {
  "profile.ts": {
    lang: "TypeScript",
    href: "#about",
    link: "About me",
    lines: [
      { key: "export const ", value: "developer = {", type: "keyword" },
      { key: "name", value: profile.name },
      { key: "basedIn", value: profile.location },
      { key: "role", value: "AI Engineer" },
      { key: "internAt", value: experience[0].company },
      { key: "research", value: experience[1].company },
      { key: "education", value: '["IIIT Ongole", "' + education[1].school + '"]', type: "code" },
      { key: "openToWork", value: "true", type: "code" },
      { key: "", value: "};", type: "code" },
    ],
  },
  "skills.json": {
    lang: "JSON",
    href: "#skills",
    link: "Explore skills",
    lines: [
      { key: "", value: "{", type: "code" },
      { key: '"languages"', value: '["Python", "SQL", "TypeScript"]', type: "code" },
      { key: '"ml"', value: '["TensorFlow", "scikit-learn"]', type: "code" },
      { key: '"web"', value: '["React", "Next.js"]', type: "code" },
      { key: '"backend"', value: '["FastAPI", "Node.js"]', type: "code" },
      { key: '"data"', value: '["PostgreSQL", "Redis"]', type: "code" },
      { key: '"tools"', value: '["Git", "Docker"]', type: "code" },
      { key: "", value: "}", type: "code" },
    ],
  },
  "projects.ts": {
    lang: "TypeScript",
    href: "#projects",
    link: "See projects",
    lines: [
      { key: "export const ", value: "projects = [", type: "keyword" },
      ...projects.map((project) => ({ key: "", value: project.title })),
      { key: "", value: "];", type: "code" },
    ],
  },
};

export default function Editor() {
  const [file, setFile] = useState("profile.ts");
  const [explore, setExplore] = useState(false);
  const { lines, lang, href, link } = data[file];
  const files = Object.keys(data);
  return (
    <aside aria-label="Interactive profile editor" className="editor">
      <div className="editor-top">
        <div className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>thanoj / portfolio</span>
        <button aria-expanded={explore} onClick={() => setExplore(!explore)}>
          {explore ? "Close" : "Files"}
        </button>
      </div>
      <div className="tabs" role="group" aria-label="Profile files">
        {files.map((f) => (
          <button
            key={f}
            aria-pressed={file === f}
            onClick={() => {
              setFile(f);
              setExplore(false);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="source">
        {explore ? (
          <div className="explorer">
            <strong>EXPLORER</strong>
            {files.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFile(f);
                  setExplore(false);
                }}
              >
                {f}
              </button>
            ))}
            <a href="#experience" onClick={() => setExplore(false)}>
              experience.md
            </a>
            <a href="#achievements" onClick={() => setExplore(false)}>
              achievements.md
            </a>
            <a href={profile.resume} download>
              resume.pdf
            </a>
          </div>
        ) : (
          <ol aria-live="polite">
            {lines.map(({ key, value, type }, i) => {
              const comma = i < lines.length - 1 && (lang !== "JSON" || i < lines.length - 2);
              return (
                <li key={i}>
                  <code>
                    {type === "keyword" ? (
                      <>
                        <em>{key}</em>
                        <span>{value}</span>
                      </>
                    ) : !key && type === "code" ? (
                      value
                    ) : (
                      <>
                        {"  "}
                        {key && (
                          <>
                            <b>{key}</b>:{" "}
                          </>
                        )}
                        <span className={value === "true" ? "bool" : "value"}>
                          {type === "code" ? value : '"' + value + '"'}
                        </span>
                        {comma ? "," : ""}
                      </>
                    )}
                  </code>
                </li>
              );
            })}
          </ol>
        )}
      </div>
      <div className="editor-foot">
        <a href={href}>{link} →</a>
        <span>{lang} · UTF-8</span>
      </div>
    </aside>
  );
}
