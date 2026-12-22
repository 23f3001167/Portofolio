import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="container inner">
      <Link href="/" className="text-link">
        Back to home
      </Link>
      <h1>All projects</h1>
      <div className="cards">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
