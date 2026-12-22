import AppDemo from "./AppDemo";
import Link from "next/link";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const href = "/projects/" + project.slug;
  return (
    <article className="project-card panel">
      {project.demo ? (
        <div className="app-preview">
          <AppDemo kind={project.demo} />
        </div>
      ) : (
        <p className="category">{project.category}</p>
      )}
      <h3>
        <Link href={href}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>

      <div className="tags">
        {project.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="project-links">
        {project.repo && (
          <a href={profile.github + "/" + project.repo} aria-label={project.title + " on GitHub"}>
            GitHub
          </a>
        )}
        <Link href={href} aria-label={"View " + project.title + " details"}>
          Read case study
        </Link>
      </div>
    </article>
  );
}
