import AppDemo from "@/components/AppDemo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import ProjectPreview from "@/components/ProjectPreview";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="container inner case">
      <Link href="/projects" className="text-link">
        All projects
      </Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      <p className="summary">{project.summary}</p>
      <p className="stack">{project.tools.join(" · ")}</p>
      {project.demo && (
        <div className="case-demo">
          <AppDemo kind={project.demo} />
        </div>
      )}
      {project.preview && (
        <figure>
          <ProjectPreview kind={project.preview} />
          <figcaption>
            {project.preview === "accuracy"
              ? "Accuracy on the exported test set"
              : "Interactive demonstration with sample data"}
          </figcaption>
        </figure>
      )}
      {project.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      {project.repo && (
        <a className="button primary" href={profile.github + "/" + project.repo}>
          View source on GitHub
        </a>
      )}
      <div className="next-project">
        <span className="label">Next project</span>
        <Link href={"/projects/" + next.slug}>{next.title}</Link>
      </div>
    </article>
  );
}
