"use client";

import { useEffect, useState, MouseEvent } from "react";
import TiltImage from "../components/TiltImage"; 

export default function Portfolio() {
  // --- Parallax Mouse Tracking State ---
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { innerWidth, innerHeight } = window;
    // Multiplier of 80 creates a pronounced, smooth 3D tracking effect
    const x = ((e.clientX / innerWidth) - 0.5) * 80;
    const y = ((e.clientY / innerHeight) - 0.5) * 80;
    
    setOffset({ x, y });
  };

  // --- Scroll Animation Observer ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    const hiddenElements = document.querySelectorAll(".hidden");
    hiddenElements.forEach((el) => observer.observe(el));

    // Cleanup function to prevent memory leaks
    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main>
      {/* --- Hero Section --- */}
      <div 
        className="hero-section"
        onMouseMove={handleHeroMouseMove}
        style={{
          // Dynamically updates the background position based on mouse coordinates
          backgroundPosition: `calc(50% + ${offset.x}px) calc(50% + ${offset.y}px)`,
          willChange: "background-position" // Hardware optimization for silky smooth movement
        }}
      >
        <img src="/images/sparkle.png" alt="Decorative sparkle" className="sparkle-img1" draggable="false" />
        <img src="/images/sparkle.png" alt="Decorative sparkle" className="sparkle-img2" draggable="false" />

        {/* Removed 'left-aligned' to center the text back in the middle of the screen */}
        <div className="hero-content">
          <div className="text5">Hi.</div>
          <div className="text4">I'm Anthony Torres.</div>
          <div className="text3">Studying Software Engineering</div>
          <div className="text2 updated-paragraph">
            I’m currently studying Software Engineering at UPRM with a strong interest in software development, machine learning, and game development. I’m driven by the idea of building tools that not only help others but also create an enjoyable and engaging experience.
          </div>
          <button className="primary-btn" onClick={() => window.open("/ATV-Resume.pdf", "_blank")}>Résumé</button>
        </div>

        <img src="/images/ScrollAnim.gif" alt="Scroll down animation" className="scroll-anim" draggable="false" />
      </div>

      {/* --- About Section --- */}
      <div className="about-section">
        <div className="about-content hidden">
          <TiltImage 
            src="/images/selfPotrait.jpeg" 
            alt="A photo of Anthony Torres" 
            className="about-photo-wrapper" 
          />
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I'm a passionate Software Engineering student with a love for creating intuitive and powerful applications. My main interests lie in full-stack development and game design, where I can blend technical challenges with creative solutions. I'm always eager to learn new technologies and collaborate on exciting projects.
            </p>
            <div className="skills-list">
              <span>Unity</span>
              <span>C#</span>
              <span>JavaScript</span>
              <span>HTML & CSS</span>
              <span>React</span>
              <span>Node.js</span>
              <span>Python</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Projects Section --- */}
      <div className="projects-section">
        <div className="projects-title hidden">My projects</div>

        <div className="project-grid">
          <div className="project-card hidden">
            <TiltImage 
              src="/images/Logos/HotdogManiaLogo.png" 
              alt="Hotdog Mania Logo" 
              className="project-image-wrapper"
            />
            <div className="project-info">
              <h3 className="project-title">Hotdog Mania</h3>
              <p className="project-description">
                Hotdog Mania is a personal project developed in Unity using C#. It initially started as a small project to see how quickly I could develop a game with a limited scope, and it has now grown to a project with a small team of three people. In this fast-paced and quirky game, players take control of an energetic green chicken on a mission to collect as many hotdogs as possible. The game is now available in itch.io and is currently on early access on the Google Play Store.
              </p>
              <button className="primary-btn" onClick={() => window.open("https://lecapn.itch.io/hotdog-mania", "_blank")}>Play Now!</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}