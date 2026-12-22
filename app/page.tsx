import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { Skills, CopyEmail } from "@/components/InteractiveSections";
import { education, experience, profile, recognition, courses } from "@/data/profile";
import { featured, projects } from "@/data/projects";

export default function Home() {
  const research = projects.find((p) => p.slug === "redrvfl")!;
  return (
    <div className="container">
      <section id="about" className="hero">
        <div>
          <h1>{profile.shortName}</h1>
          <p>{profile.title}</p>
          <div className="intro-links">
            <a href="#projects">View projects</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
        <a className="degrees" href="#education">
          <span>
            <strong>IIIT Ongole</strong> Computer Science
          </span>
          <span>
            <strong>IIT Madras</strong> Data Science
          </span>
        </a>
      </section>
      <section id="research" className="research">
        <p className="category">Research at SRM University-AP</p>
        <h2>Forecasting financial time series with RedRVFL</h2>
        <p>
          I proposed using attention to combine raw inputs with LSTM features before ridge
          regression
        </p>
        <Link className="text-link" href={"/projects/" + research.slug}>
          Read the research proposal
        </Link>
      </section>
      <section id="projects" className="block">
        <div className="heading">
          <h2>Selected projects</h2>
          <Link className="text-link" href="/projects">
            All {projects.length} projects
          </Link>
        </div>
        <div className="cards">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <section id="experience" className="block">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article key={job.company} className="line">
            <div>
              <h3>{job.company}</h3>
              <small>{job.dates}</small>
            </div>
            <div>
              <strong>{job.position}</strong>
              <p>{job.description}</p>
            </div>
          </article>
        ))}
      </section>
      <section id="achievements" className="block">
        <h2>Achievements</h2>
        <div className="honors">
          {recognition.map((r) => (
            <div key={r.event} className="line">
              <h3>{r.event}</h3>
              <p>{r.result}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="education" className="block">
        <h2>Education</h2>
        {education.map((e) => (
          <div className="line" key={e.school}>
            <h3>{e.school}</h3>
            <p>{e.course}</p>
          </div>
        ))}
        <h2 className="minor">Selected certificates</h2>
        {courses.map(([org, title]) => (
          <div className="line" key={title}>
            <h3>{org}</h3>
            <p>{title}</p>
          </div>
        ))}
      </section>
      <section id="skills" className="block">
        <h2>Skills</h2>
        <Skills />
      </section>
      <section id="contact" className="block">
        <h2>Contact</h2>
        <p>
          I’m {profile.name}, based in {profile.location}. I’m open to engineering roles and
          research collaborations
        </p>
        <div className="links">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <CopyEmail />
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.cv} download>
            Download CV
          </a>
          <a href={profile.resume} download>
            Download résumé
          </a>
        </div>
      </section>
    </div>
  );
}
