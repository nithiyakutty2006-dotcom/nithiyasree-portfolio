import React from 'react';
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  Code2,
  Image as ImageIcon,
  MailWarning,
  Monitor,
  ShieldAlert,
  ShoppingCart,
  UserRoundCheck,
} from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'Calculator',
    category: 'Web Development',
    theme: 'calculator',
    icon: Calculator,
    description:
      'A simple, interactive calculator application for performing basic mathematical operations.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Modern Shop – E-commerce Website',
    category: 'E-commerce',
    theme: 'shop',
    icon: ShoppingCart,
    description:
      'A modern e-commerce website with an attractive interface and an interactive shopping experience.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'SentrySpam – Email Spam & Phishing Detection',
    category: 'Email Security',
    theme: 'email',
    icon: MailWarning,
    description:
      'A web application that analyzes email content and identifies potentially suspicious, spam, and phishing messages, displaying prediction results through a simple interface.',
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Image Forgery Detection',
    category: 'Machine Learning',
    theme: 'image',
    icon: ImageIcon,
    description:
      'An image analysis application that predicts whether an image is authentic or potentially forged using feature extraction and three machine learning algorithms.',
    technologies: ['Python', 'Machine Learning', 'Image Processing', 'Streamlit'],
    algorithms: ['SVM', 'Random Forest', 'Gradient Boosting'],
  },
  {
    title: 'Advanced Placement Management System',
    category: 'Database Systems',
    theme: 'placement',
    icon: BriefcaseBusiness,
    description:
      'A database-driven application for managing student profiles, companies, job opportunities, eligibility checks, shortlisting, and placement tracking.',
    technologies: ['SQL', 'DBMS', 'Database Design', 'Web Development'],
  },
  {
    title: 'TechPulse – Hardware & System Monitoring Dashboard',
    category: 'System Monitoring',
    theme: 'monitor',
    icon: Activity,
    description:
      'A Python desktop dashboard for real-time CPU, RAM, running-process, and system-performance monitoring, with search functionality.',
    technologies: ['Python', 'Tkinter', 'CustomTkinter', 'MySQL', 'Psutil'],
  },
  {
    title: 'Smart Visitor Management System',
    category: 'Visitor Management',
    theme: 'visitor',
    icon: UserRoundCheck,
    description:
      'A Python application for visitor registration, OpenCV photo capture, visitor records, search, dashboard statistics, and WhatsApp integration.',
    technologies: ['Python', 'OpenCV', 'MySQL', 'Tkinter', 'PyWhatKit'],
  },
  {
    title: 'Sales Data Visualization Dashboard',
    category: 'Data Analytics',
    theme: 'analytics',
    icon: ChartNoAxesCombined,
    description:
      'A Python–MySQL analytics workflow that cleans sales data with Pandas and visualizes sales trends and business performance using Matplotlib.',
    technologies: ['Python', 'MySQL', 'Pandas', 'Matplotlib', 'Python IDLE'],
  },
  {
    title: 'Freelancer Business Website',
    category: 'Web Development',
    theme: 'freelance',
    icon: Code2,
    description:
      'A professional, responsive website for an individual planning a freelance business, designed to showcase services and establish an online presence.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'SENTINEL-X – Deep Learning-Based Cybersecurity Threat Detection',
    category: 'Deep Learning',
    theme: 'sentinel',
    icon: ShieldAlert,
    description:
      'A cybersecurity monitoring system for identifying suspicious network activity, analyzing potential threats, calculating risk scores, managing incidents, and presenting information in an interactive SOC dashboard.',
    technologies: [
      'Python',
      'Deep Learning',
      'NumPy',
      'Pandas',
      'SQL',
      'FastAPI',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    github: 'https://github.com/nithiyakutty2006-dotcom/SENTINEL-x',
    demo: 'https://sentinel-x-72rs.onrender.com/',
  },
];

const ProjectArt = ({ project }) => {
  const Icon = project.icon;

  return (
    <div
      className={`project-art project-art--${project.theme}`}
      role="img"
      aria-label={`${project.title} technology illustration`}
    >
      <span className="project-art-grid" aria-hidden="true" />
      <span className="project-art-orbit" aria-hidden="true" />
      <span className="project-art-orbit project-art-orbit-secondary" aria-hidden="true" />
      <span className="project-art-glow" aria-hidden="true" />
      <span className="project-art-line project-art-line-one" aria-hidden="true" />
      <span className="project-art-line project-art-line-two" aria-hidden="true" />
      <span className="project-art-icon" aria-hidden="true">
        <Icon size={42} strokeWidth={1.5} />
      </span>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">
        <span className="text-gradient">Featured Projects</span>
      </h2>

      <div className="projects-grid reveal active">
        {projects.map((project) => (
          <article key={project.title} className="project-card glass-card">
            <ProjectArt project={project} />

            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              {project.algorithms && (
                <div className="project-algorithms">
                  <span className="project-detail-label">Algorithms</span>
                  <span>{project.algorithms.join(' · ')}</span>
                </div>
              )}

              <div className="project-tech" aria-label="Technology stack">
                {project.technologies.map((technology) => (
                  <span key={technology} className="tech-badge">{technology}</span>
                ))}
              </div>

              {(project.github || project.demo) && (
                <div className="project-actions">
                  {project.github && (
                    <a
                      className="project-link project-link-primary"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={16} aria-hidden="true" />
                      GitHub
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      className="project-link project-link-secondary"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Monitor size={16} aria-hidden="true" />
                      Live Demo
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
