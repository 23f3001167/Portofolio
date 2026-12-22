"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile, education, experience, recognition, courses, skills } from "@/data/profile";
import { projects } from "@/data/projects";

const sections = [
  "About",
  "Research",
  "Projects",
  "Experience",
  "Achievements",
  "Education",
  "Skills",
  "Contact",
];
const commands: { label: string; href: string; kind: string; keywords?: string }[] = [
  { label: "Home", href: "/", kind: "Page" },
  ...sections.map((label) => ({ label, href: "/#" + label.toLowerCase(), kind: "Section" })),
  { label: "All projects", href: "/projects", kind: "Page" },
  ...projects.map((item) => ({
    label: item.title,
    href: "/projects/" + item.slug,
    kind: "Project",
    keywords: [item.category, item.summary, ...item.tools].join(" "),
  })),
  ...experience.map((job) => ({
    label: job.company,
    href: "/#" + job.id,
    kind: "Experience",
    keywords: [job.position, job.description, ...job.tools].join(" "),
  })),
  ...recognition.map((r) => ({
    label: r.event,
    href: "/#" + r.id,
    kind: "Achievement",
    keywords: r.result + " " + r.detail,
  })),
  ...education.map((e) => ({
    label: e.school,
    href: "/#" + e.id,
    kind: "Education",
    keywords: e.course,
  })),
  ...courses.map(([org, title], i) => ({
    label: title,
    href: "/#course-" + i,
    kind: "Certificate",
    keywords: org,
  })),
  ...skills.map(([group, items]) => ({
    label: group,
    href: "/#skills-" + encodeURIComponent(group),
    kind: "Skills",
    keywords: items,
  })),
  { label: "Download résumé", href: profile.resume, kind: "PDF" },
  { label: "Download CV", href: profile.cv, kind: "PDF" },
  { label: "GitHub", href: profile.github, kind: "Profile" },
  { label: "LinkedIn", href: profile.linkedin, kind: "Profile" },
  { label: "Email Thanoj", href: "mailto:" + profile.email, kind: "Contact" },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Navigation() {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(true);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const phrase = normalize(query.trim());
  const matches = commands
    .filter((item) =>
      phrase
        .split(/\s+/)
        .every((word) =>
          normalize([item.label, item.kind, item.keywords].join(" ")).includes(word),
        ),
    )
    .sort(
      (a, b) =>
        Number(normalize(b.label).startsWith(phrase)) -
        Number(normalize(a.label).startsWith(phrase)),
    );

  function palette() {
    setQuery("");
    setIndex(0);
    setOpen(false);
    dialog.current?.showModal();
    search.current?.focus();
  }
  function switchTheme() {
    const isLight = !light;
    document.documentElement.classList.toggle("dark", !isLight);
    setLight(isLight);
    try {
      localStorage.setItem("tk-theme", isLight ? "light" : "dark");
    } catch {}
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tk-theme") !== "dark";
      document.documentElement.classList.toggle("dark", !saved);
      setLight(saved);
    } catch {}
    function keys(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else palette();
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", keys);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", keys);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  useEffect(() => {
    if (path !== "/") return;
    const nodes = sections.map((label) => document.getElementById(label.toLowerCase()));
    function scroll() {
      const current = nodes
        .filter((node) => node && node.getBoundingClientRect().top <= 125)
        .at(-1);
      setActive(
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
          ? "contact"
          : (current?.id ?? ""),
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [path]);

  return (
    <>
      <header
        ref={header}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <div className="container bar">
          <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
            {sections.map((label) => {
              const id = label.toLowerCase();
              const here =
                path === "/" ? active === id : path.startsWith("/projects") && id === "projects";
              return (
                <Link
                  key={id}
                  href={"/#" + id}
                  onClick={() => setOpen(false)}
                  aria-current={here ? "location" : undefined}
                >
                  {label}
                </Link>
              );
            })}
            <button className="mobile-theme" onClick={switchTheme}>
              {light ? "Dark mode" : "Light mode"}
            </button>
          </nav>
          <div className="tools">
            <button
              className="command"
              onClick={palette}
              aria-label="Search portfolio"
              aria-keyshortcuts="Control+k Meta+k"
            >
              Search <kbd>Ctrl K</kbd>
            </button>
            <button className="theme" onClick={switchTheme}>
              {light ? "Dark" : "Light"}
            </button>
            <a className="nav-cv" href={profile.cv} download>
              CV
            </a>
            <a className="nav-resume" href={profile.resume} download>
              Résumé
            </a>
            <button
              className="menu"
              ref={menu}
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <dialog
        className="palette"
        ref={dialog}
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="searchline">
            <input
              ref={search}
              value={query}
              aria-label="Find a section or project"
              placeholder="Search roles, projects, skills and certificates"
              autoComplete="off"
              onChange={(e) => {
                setIndex(0);
                setQuery(e.target.value);
              }}
              onKeyDown={(e) => {
                if (!matches.length) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  dialog.current?.querySelectorAll("a")[index]?.click();
                }
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const next =
                    (index + (e.key === "ArrowUp" ? -1 : 1) + matches.length) % matches.length;
                  setIndex(next);
                  dialog.current?.querySelectorAll("a")[next]?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button onClick={() => dialog.current?.close()}>Esc</button>
          </div>
          <div className="matches">
            {matches.length === 0 && <p role="status">No matches. Try “projects” or “skills”</p>}
            {matches.map(({ label, href, kind }, i) => (
              <a
                key={kind + label}
                href={href}
                download={kind === "PDF" || undefined}
                className={index === i ? "chosen" : ""}
                onFocus={() => setIndex(i)}
                onClick={() => dialog.current?.close()}
              >
                {label}
                <small>{kind}</small>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
