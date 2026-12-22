import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { ResearchGuide, Contact } from "@/components/PortfolioFeatures";
import { Skills } from "@/components/InteractiveSections";
import { education, experience, profile, recognition, courses } from "@/data/profile";
import { featured, projects } from "@/data/projects";

export const metadata = {
  alternates: { canonical: profile.site },
  twitter: { card: "summary_large_image" },
};

const structuredProfile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: profile.site,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    url: profile.site,
    sameAs: [profile.github, profile.linkedin],
    jobTitle: experience[0].position,
    worksFor: { "@type": "Organization", name: experience[0].company },
    knowsAbout: [
      "Machine learning",
      "Computer vision",
      "Full-stack development",
      "Time series forecasting",
    ],
    award: recognition.map((entry) => entry.event + " — " + entry.result),
  },
};

export default function Home() {
  const research = projects.find((p) => p.slug === "redrvfl")!;
  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredProfile).replace(/</g, "\\u003c"),
        }}
      />
      <section id="about" className="hero">
        <div>
          <div className="category">{profile.location}</div>
          <h1>{profile.shortName}</h1>
          <p>{profile.title}</p>
          <p className="bio">
            I build web applications for schools and voice assistants that help customers place and
            update orders
          </p>
          <div className="intro-links">
            <a href="#projects">View projects</a>
            <a href={profile.resume} download>Download résumé</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
        <div className="snapshot">
          <a href="#experience">
            <small>Currently at {experience[0].company}</small>
            <strong>{experience[0].position}</strong>
          </a>
          <a href="#education">
            <small>Education</small>
            <strong>IIIT Ongole and IIT Madras</strong>
          </a>
          <a href="#achievements">
            <small>Flipkart GRiD 8.0</small>
            <strong>National semi-finalist</strong>
          </a>
        </div>
      </section>
      <section id="research" className="research">
        <div>
          <p className="category">Research at SRM University-AP</p>
          <h2>Forecasting financial time series with RedRVFL</h2>
          <p>
            I proposed using attention to combine raw inputs with LSTM features before ridge
            regression
          </p>
          <Link className="text-link" href={"/projects/" + research.slug}>
            Read the research proposal
          </Link>
        </div>
        <ResearchGuide />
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
        <div className="career">
          {experience.map((job) => (
            <article id={job.id} key={job.company} className="line">
              <div>
                <h3>{job.company}</h3>
                <small>{job.dates}</small>
              </div>
              <div>
                <strong>{job.position}</strong>
                <p>{job.description}</p>
                <div className="tags">
                  {job.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="achievements" className="block">
        <h2>Achievements</h2>
        <div className="honors">
          {recognition.map((r) => (
            <div key={r.event} id={r.id} className="line">
              <div className="category">{r.event}</div>
              <h3>{r.result}</h3>
              <p>{r.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="education" className="block">
        <h2>Education</h2>
        <div className="degrees-list">
          {education.map((e) => (
            <div key={e.school} id={e.id}>
              <div className="category">{e.field}</div>
              <h3>{e.school}</h3>
              <p>{e.course}</p>
            </div>
          ))}
        </div>
        <h2 className="minor" id="certificates">
          Selected certificates
        </h2>
        {courses.map(([org, title], i) => (
          <div className="line" key={title} id={"course-" + i}>
            <h3>{org}</h3>
            <p>{title}</p>
          </div>
        ))}
      </section>
      <section id="skills" className="block">
        <h2>Skills</h2>
        <Skills />
      </section>
      <Contact />
    </div>
  );
}
