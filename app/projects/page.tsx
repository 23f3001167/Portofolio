import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="container inner">
      <Link href="/" className="text-link">
        Back to home
      </Link>
      <h1>Projects</h1>
      {projects.map((project) => (
        <Link key={project.slug} className="project-row" href={"/projects/" + project.slug}>
          <span className="category">{project.category}</span>
          <div>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
          </div>
          <span className="text-link">View project</span>
        </Link>
      ))}
    </div>
  );
}
