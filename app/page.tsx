import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const github = "https://github.com/anthonyTorres300";
const linkedin = "https://www.linkedin.com/in/anthony-torres300/";

const projects = [
  {
    name: "Hephaestus",
    category: "Full-stack development",
    theme: "hephaestus",
    image: "/images/hephaestus.webp",
    imageSize: 120,
    description:
      "I built an internship tracker that puts applications, deadlines, résumé versions, and follow-ups in one place. Its CSV import lets students review their existing application log before saving it.",
    tools: "Next.js · TypeScript · PostgreSQL · Supabase",
    url: `${github}/Hephaestus-Internship-Tracker`,
    link: "View code",
  },
  {
    name: "Hotdog Mania",
    category: "Game development",
    theme: "hotdog",
    image: "/images/hotdog-mania.webp",
    imageSize: 640,
    description:
      "I built the original Unity prototype and developed gameplay, controls, and UI as it grew into a team project. You play as a green chicken collecting hotdogs while dodging hazards.",
    tools: "Unity · C#",
    url: "https://lecapn.itch.io/hotdog-mania",
    link: "Play the web demo",
  },
  {
    name: "LiDRON",
    category: "Robotics research",
    theme: "lidron",
    description:
      "I became software lead and co-project manager for a student UAV team. My work included LiDAR-based mapping and testing perception software in Gazebo before deployment.",
    tools: "ROS 2 · Gazebo · LiDAR · MAVLink",
    url: "https://github.com/LiDRON7/Autonomous-Systems",
    link: "View team repository",
  },
];

const experience = [
  {
    name: "Collins Aerospace",
    role: "Digital Technology Co-op",
    dates: "Jun–Dec 2026",
    description:
      "Wrote Python validation scripts and Oracle SQL queries to audit engineering data during a migration, including whether CAD assemblies still referenced the intended parts and revisions.",
  },
  {
    name: "Wovenware",
    role: "Software Development Internship",
    dates: "Jun–Jul 2023",
    description:
      "Contributed to an internal HR application, connecting front-end and back-end features using Vue, Java, Spring, and SQL.",
  },
];

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#main">Anthony Torres<span aria-hidden="true">.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="container hero" aria-labelledby="name">
          <div className="hero-copy">
            <p className="eyebrow">Software engineering student · UPR Mayagüez</p>
            <h1 id="name">Anthony<br />Torres<span aria-hidden="true">.</span></h1>
            <p className="intro">I build full-stack tools, write software that makes data easier to trust, and still make games in Unity.</p>
            <div className="hero-links">
              <a className="action action-primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
              <a className="action action-secondary" href={`${basePath}/ATV-Resume.pdf`}>Résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-portrait">
            <Image
              src={`${basePath}/images/anthony-torres.webp`}
              width={400}
              height={400}
              alt="Anthony Torres"
              preload
            />
            <figcaption>Puerto Rico <span>Class of 2029</span></figcaption>
          </figure>
        </section>

        <section className="container section projects" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.theme}`} key={project.name}>
                {project.image && (
                  <div className="project-art">
                    <Image
                      src={`${basePath}${project.image}`}
                      width={project.imageSize}
                      height={project.imageSize}
                      alt=""
                    />
                  </div>
                )}
                <div className="project-copy">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="description">{project.description}</p>
                  <p className="tools">{project.tools}</p>
                  <a className="text-link" href={project.url}>{project.link} <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section experience" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-entry" key={item.name}>
                <div>
                  <p className="eyebrow">{item.dates}</p>
                  <h3>{item.name}</h3>
                  <p className="role">{item.role}</p>
                </div>
                <p className="description">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container section about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            <p>I started programming through Unity. At the University of Puerto Rico at Mayagüez, that interest grew into full-stack development and robotics.</p>
            <p>Outside my own projects, I lead ColorStack @ UPRM and mentor students in C++ and recursion as an advanced programming lab mentor.</p>
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <p>Anthony Torres</p>
        <nav aria-label="Contact">
          <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
          <a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
        </nav>
      </footer>
    </>
  );
}
