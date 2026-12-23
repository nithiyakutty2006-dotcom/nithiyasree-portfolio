import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  GraduationCap,
  Mail,
} from 'lucide-react';
import './Hero.css';

const roles = [
  'Aspiring Data Analyst',
  'Python Developer',
  'SQL & MySQL Developer',
  'Power BI Enthusiast',
  'Tableau Developer',
  'Data Visualization Enthusiast',
  'Machine Learning Enthusiast',
  'AI & Data Science Student',
  'Freelance Web Developer',
  'Dashboard Developer',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(() => (
    typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? roles[0]
      : ''
  ));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let delay = isDeleting ? 40 : 75;
    let timeout;

    if (!isDeleting && typedText === currentRole) {
      delay = 1500;
      timeout = window.setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && typedText === '') {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      }, 350);
    } else {
      timeout = window.setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentRole.slice(0, typedText.length - 1)
            : currentRole.slice(0, typedText.length + 1),
        );
      }, delay);
    }

    return () => window.clearTimeout(timeout);
  }, [isDeleting, roleIndex, typedText]);

  return (
    <section id="home" className="hero-section section">
      <div className="hero-content reveal active">
        <div className="hero-text">
          <span className="hero-eyebrow">DATA ANALYST PORTFOLIO</span>
          <h1 className="hero-greeting">
            Hi, I'm <span className="hero-name text-gradient">Nithiyasree.I</span>
          </h1>

          <div className="hero-role" aria-label={roles.join(', ')}>
            <span className="hero-role-text" aria-hidden="true">{typedText}</span>
            <span className="hero-caret" aria-hidden="true" />
            <span className="hero-visually-hidden">
              {roles.join(', ')}
            </span>
          </div>

          <p className="hero-description">
            I am a B.Tech Artificial Intelligence and Data Science student
            passionate about data analytics, Python programming, SQL, and data
            visualization. I enjoy transforming raw data into meaningful
            insights and building practical solutions through technology.
          </p>

          <div className="hero-education">
            <GraduationCap size={19} aria-hidden="true" />
            <span>
              B.Tech Artificial Intelligence and Data Science
              <span className="hero-education-detail">
                Kathir College of Engineering <span aria-hidden="true">·</span> Expected 2028
              </span>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={18} aria-hidden="true" /> Contact Me
            </a>
          </div>

          <div className="hero-socials" role="group" aria-label="Social profiles">
            <a
              href="https://www.linkedin.com/in/nithiyasree-i-414735372"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://github.com/nithiyakutty2006-dotcom"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <span className="hero-social-caption">Find me online</span>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="hero-image-glow" aria-hidden="true" />
          <div className="hero-image-frame">
            <img
              src="/profile.jpeg"
              alt="Nithiyasree.I"
              className="hero-image"
            />
          </div>
          <div className="hero-image-caption">
            <span className="hero-caption-dot" aria-hidden="true" />
            Curious mind. Data-driven solutions.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
