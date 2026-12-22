import Link from "next/link";
import type { Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" href={"/projects/" + project.slug}>
      {project.preview && <ProjectPreview kind={project.preview} />}
      <div className="category">{project.category}</div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <span className="text-link">View project</span>
    </Link>
  );
}
