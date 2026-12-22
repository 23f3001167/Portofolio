"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/projects", "Projects"],
  ["/#experience", "Experience"],
  ["/#about", "About"],
  ["/#contact", "Contact"],
];

export default function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tk-theme") === "dark";
      document.documentElement.classList.toggle("dark", saved);
      setDark(saved);
    } catch {
      // Local storage is optional.
    }
  }, []);

  function switchTheme() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark(!dark);
    try {
      localStorage.setItem("tk-theme", dark ? "light" : "dark");
    } catch {
      // Keep the active theme for this page even in private browsing.
    }
  }

  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="container bar">
        <Link
          href="/"
          className="wordmark"
          aria-label="Thanoj Kumar home"
          onClick={() => setOpen(false)}
        >
          MTK<span>.</span>
        </Link>
        <button
          ref={menuButton}
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="navigation"
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {links.map(([href, label]) => (
            <Link
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <button type="button" className="theme" onClick={switchTheme}>
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </nav>
      </div>
    </header>
  );
}
