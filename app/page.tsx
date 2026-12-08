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
    image: "/images/lidron-logo.webp",
    imageSize: 200,
    description:
      "I went from student researcher to leading a 12-person software team, then became co-project manager and system integrator. I helped validate LiDAR mapping in Gazebo before hardware deployment.",
    tools: "ROS 2 · Gazebo · LiDAR · MAVLink",
  },
];

const skills = [
  { area: "Languages", tools: "Python, Java, C++, C#, TypeScript, JavaScript, SQL, MATLAB, HTML & CSS" },
  { area: "Web & APIs", tools: "React, Next.js, Vue.js, Spring Boot, REST API design, Supabase" },
  { area: "Data & Automation", tools: "PostgreSQL, Oracle SQL, data pipelines, migration validation, Ignition" },
  { area: "Dev Tools & Testing", tools: "Git, GitHub, GitHub Actions, Docker, Google Cloud, pytest, JUnit" },
  { area: "Robotics & Games", tools: "ROS 2, Gazebo SITL, MAVLink, Raspberry Pi, LiDAR SLAM, sensor fusion, Unity" },
  { area: "Leadership & Teaching", tools: "Systems thinking, technical leadership, mentoring, Agile/Scrum, SAFe PI planning" },
];

const experience = [
  {
    name: "Collins Aerospace",
    role: "Digital Technology Co-op · PLM Migration & Data Automation",
    dates: "Jun–Dec 2026",
    description:
      "Built Python tooling to validate engineering migration data and wrote Oracle SQL audits to check SolidWorks assembly dependencies. Prepared CSV reports that made validation progress and findings visible to reviewers.",
  },
  {
    name: "ColorStack @ UPRM",
    role: "Chapter President · Previously Vice President",
    dates: "2026–Present",
    description:
      "Lead the executive board, helped grow the chapter by about 100 members, and founded StackWorks so students can build technical projects together.",
  },
  {
    name: "UPR Mayagüez",
    role: "Teaching Assistant · Introduction to Programming",
    dates: "Aug 2025–Present",
    description:
      "Design Python assignments and help students debug their work in office hours. I also mentored students in C++, object-oriented programming, and recursion in Advanced Programming.",
  },
  {
    name: "Wovenware",
    role: "Software Development Internship",
    dates: "Jun–Jul 2023",
    description:
      "Contributed to an internal HR application, connecting front-end and back-end features using Vue, Java, Spring, and SQL.",
  },
];

const highlights = [
  {
    title: "Teaching STEM through game design",
    category: "GMiS 2026",
    description:
      "I co-led a workshop with CAHSI Game Studio for K–12 educators in Albuquerque. We explored how teachers can use video game design to engage students in STEM.",
    image: "gmis-workshop.webp",
    width: 850,
    height: 638,
    alt: "Workshop team posing together at GMiS 2026",
    post: "7508590925749624832",
  },
  {
    title: "Leading ColorStack @ UPRM",
    category: "Student leadership",
    description:
      "I shared what I wanted to build as chapter president, including StackWorks, more student events, and new ways for members to take on leadership roles.",
    image: "colorstack-presidency.webp",
    width: 850,
    height: 850,
    alt: "ColorStack mark with the UPR Mayagüez bulldog",
    post: "7497956016047755264",
    artwork: true,
  },
  {
    title: "Designing a Balatro-inspired assignment",
    category: "Teaching",
    description:
      "I worked with a team to turn poker-hand evaluation into a programming assignment for more than 120 students, using game mechanics to teach functions, loops, and data structures.",
    image: "balatro-assignment.webp",
    width: 850,
    height: 1133,
    alt: "The Balatro assignment development team in a classroom",
    post: "7397139540307501056",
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
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#highlights">Highlights</a>
            <a href="#about">About</a>
            <a className="app-link" href="https://hephaestus-tracker.vercel.app/">
              Hephaestus <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero-band" aria-labelledby="name">
          <div className="container hero">
            <div className="hero-copy">
              <p className="eyebrow">Software engineering student · UPR Mayagüez</p>
              <h1 id="name" aria-label="Anthony Torres">
                <span className="title-cutout">An<span className="title-letter">t</span>hony</span>{" "}
                <span className="title-cutout">Torres<span className="title-period" aria-hidden="true">.</span></span>
              </h1>
              <p className="intro">I build full-stack tools, write software that makes data easier to trust, and still make games in Unity.</p>
              <div className="hero-links">
                <a className="action action-primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
                <a className="action action-secondary" href={`${basePath}/ATV-Resume.pdf`}>Résumé <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <figure className="hero-portrait">
              <div className="portrait-mat">
                <Image
                  src={`${basePath}/images/anthony-torres.webp`}
                  width={800}
                  height={800}
                  alt="Anthony Torres"
                  preload
                />
              </div>
              <figcaption>Puerto Rico <span>Class of 2029</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="container section projects" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title"><span>Selected projects</span></h2>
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
                  {project.url && (
                    <a className="text-link" href={project.url}>{project.link} <span aria-hidden="true">↗</span></a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section skills" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title"><span>Skills</span></h2>
          <dl className="skills-grid">
            {skills.map(({ area, tools }) => (
              <div className="skill-group" key={area}>
                <dt>{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="experience-band" id="experience" aria-labelledby="experience-title">
          <div className="container section experience">
            <h2 id="experience-title"><span>Experience</span></h2>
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
          </div>
        </section>

        <section className="container section highlights" id="highlights" aria-labelledby="highlights-title">
          <h2 id="highlights-title"><span>Highlights</span></h2>
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.post}>
                <div className={item.artwork ? "highlight-art highlight-logo" : "highlight-art"}>
                  <Image
                    src={`${basePath}/images/${item.image}`}
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                  />
                </div>
                <div className="highlight-copy">
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p className="description">{item.description}</p>
                  <a
                    className="text-link"
                    href={`https://www.linkedin.com/feed/update/urn:li:activity:${item.post}/`}
                    aria-label={`Read about ${item.title.toLowerCase()} on LinkedIn`}
                  >
                    Read on LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section about" id="about" aria-labelledby="about-title">
          <h2 id="about-title"><span>About me</span></h2>
          <div className="about-copy">
            <p>I got into tech because I wanted to understand how computers and game consoles worked. Unity was my first way to build something myself. At UPR Mayagüez, that interest grew into full-stack development and robotics.</p>
            <p>Teaching and chapter work give me a chance to share what I learn, whether I’m walking someone through a Python bug or helping a student team get its first project off the ground.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>Anthony Torres</p>
          <nav aria-label="Contact">
            <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
            <a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </footer>
    </>
  );
}
