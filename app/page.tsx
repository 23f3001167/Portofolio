import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Editor from "@/components/Editor";
import { Experience, Skills, CopyEmail } from "@/components/InteractiveSections";
import { education, experience, profile, recognition } from "@/data/profile";
import { featured, projects } from "@/data/projects";

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="intro-area">
        <div className="container">
          <section className="hero" aria-label="Introduction">
            <div className="hero-text">
              <p className="greeting">// Hello, I’m</p>
              <h1>
                Thanoj <span>Kumar</span>
              </h1>
              <p className="role">{profile.title}</p>
              <p className="intro">
                I build voice assistants and web applications. My research at SRM University-AP
                focused on forecasting financial time series with neural networks
              </p>
              <div className="actions">
                <a className="button primary" href="#projects">
                  View projects <span aria-hidden="true">→</span>
                </a>
                <a className="button" href={profile.resume} download>
                  Download résumé
                </a>
              </div>
              <div className="links">
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={"mailto:" + profile.email}>Email</a>
              </div>
            </div>
            <Editor />
          </section>
          <div className="overview" aria-label="Profile overview">
            <a href="#experience">
              <small>Current role</small>
              <b>{experience[0].company}</b>
              <span>{experience[0].position}</span>
            </a>
            <a href="#education">
              <small>Dual degrees</small>
              <b>IIIT Ongole &amp; IIT Madras</b>
              <span>Computer Science &amp; Data Science</span>
            </a>
            <Link href="/projects">
              <small>Portfolio</small>
              <b>{projects.length} projects</b>
              <span>AI, research &amp; full stack</span>
            </Link>
            <a href="#achievements">
              <small>Recognition</small>
              <b>{recognition[0].event}</b>
              <span>{recognition[0].result}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <section id="about" className="section">
          <SectionTitle label="profile.ts" title="About me" />
          <div className="about">
            <div>
              <h3>From model experiments to working software</h3>
              <p>
                I’m {profile.name}, a computer science and data science student based in{" "}
                {profile.location}. I like working on the details that make an application useful,
                like remembering the rest of a voice order when a customer changes one item
              </p>
              <p>
                At SRM University-AP, I studied how a forecasting model combines raw observations
                with learned features. At Manuscripts, I work across React, Fastify and PostgreSQL
                to build features for a school application
              </p>
            </div>
            <div className="panel focus">
              <p className="category">Current work</p>
              <h3>{experience[0].position}</h3>
              <p>
                {experience[0].company} · {experience[0].dates}
              </p>
              <div className="tags">
                {experience[0].tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a className="text-link" href="#experience">
                Explore experience →
              </a>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <SectionTitle label="experience.md" title="Experience & research" />
          <Experience />
        </section>

        <section id="projects" className="section">
          <SectionTitle label="projects.ts" title="Featured projects" />
          <div className="cards">
            {featured.map((item) => (
              <ProjectCard project={item} key={item.slug} />
            ))}
          </div>
          <div className="center">
            <Link className="button" href="/projects">
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionTitle label="skills.json" title="Skills & tools" />
          <Skills />
        </section>

        <section id="education" className="section">
          <SectionTitle label="education.md" title="Education" />
          <div className="schools">
            {education.map(({ school, course }) => (
              <article className="panel" key={school}>
                <p className="category">2023 – Present</p>
                <h3>{school}</h3>
                <p>{course}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="achievements" className="section">
          <SectionTitle label="achievements.md" title="Achievements" />
          <div className="awards">
            {recognition.map(({ event, result }) => (
              <article key={event} className="panel">
                <p className="category">{event}</p>
                <h3>{result}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <SectionTitle label="contact.md" title="Get in touch" />
          <p>I’m open to engineering roles, applied AI projects and research collaborations</p>
          <div className="address">
            <a className="email" href={"mailto:" + profile.email}>
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          <div className="links">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.resume} download>
              Download résumé
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
