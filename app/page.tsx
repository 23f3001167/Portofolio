import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { education, experience, profile, recognition, skills } from "@/data/profile";
import { featured } from "@/data/projects";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">{profile.location}</p>
          <h1>
            {profile.shortName}
            <span>.</span>
          </h1>
          <p className="role">{profile.title}</p>
          <p className="intro">
            I build voice assistants and web applications. At SRM University-AP, I studied how
            neural networks forecast financial time series.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              View projects
            </a>
            <a className="button" href={profile.resume} download>
              Download résumé
            </a>
          </div>
        </div>
        <aside aria-label="Profile at a glance">
          <div>
            <h2 className="label">Currently</h2>
            <strong>{experience[0].position}</strong>
            <p>{experience[0].company}</p>
          </div>
          <div>
            <h2 className="label">Education</h2>
            <strong>Computer Science &amp; Data Science</strong>
            <p>IIIT Ongole and IIT Madras</p>
          </div>
          <div>
            <h2 className="label">Connect</h2>
            <div className="links">
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={"mailto:" + profile.email}>Email</a>
            </div>
          </div>
        </aside>
      </section>

      <section id="projects" className="section">
        <div className="section-head">
          <h2>Selected projects</h2>
          <Link className="text-link" href="/projects">
            All projects
          </Link>
        </div>
        <div className="cards">
          {featured.map((item) => (
            <ProjectCard project={item} key={item.slug} />
          ))}
        </div>
      </section>

      <section id="experience" className="section split">
        <h2>Experience</h2>
        <div>
          {experience.map(({ company, position, dates, description }) => (
            <article key={company} className="job">
              <div className="job-title">
                <h3>{company}</h3>
                <span>{dates}</span>
              </div>
              <strong>{position}</strong>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section split">
        <h2>About me</h2>
        <div className="about">
          <p>
            I’m {profile.name}, a student and developer based in {profile.location}. I work across
            machine learning and web development. At SRM University-AP, I studied how forecasting
            models combine different kinds of information. At Manuscripts, I work on how an
            assistant remembers a customer’s order when they change their mind.
          </p>
          <h3>Education</h3>
          {education.map(({ school, course }) => (
            <p key={school}>
              <strong>{school}</strong>
              <br />
              {course}
            </p>
          ))}
          <h3>Recognition</h3>
          <ul>
            {recognition.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
          <h3>Technical skills</h3>
          {skills.map(([name, tools]) => (
            <p key={name}>
              <strong>{name}</strong>
              <br />
              {tools}
            </p>
          ))}
        </div>
      </section>

      <section id="contact" className="section split">
        <h2>Get in touch</h2>
        <div className="contact">
          <p>
            I’m open to software engineering roles, applied AI projects and research collaborations.
          </p>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email}
          </a>
          <div className="links">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.resume} download>
              Download résumé
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
