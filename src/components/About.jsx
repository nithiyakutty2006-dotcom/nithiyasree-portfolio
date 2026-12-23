import React from 'react';
import {
  BookOpen,
  Briefcase,
  Code,
  LineChart,
  Target,
} from 'lucide-react';
import './About.css';

const interests = [
  'Data Analytics',
  'Data Science',
  'Data Visualization',
  'Exploratory Data Analysis',
  'Data Cleaning',
  'Business Intelligence',
  'Artificial Intelligence',
  'Machine Learning',
  'Statistical Analysis',
  'Dashboard Development',
];

const strengths = [
  'Problem Solving',
  'Quick Learning',
  'Analytical Thinking',
  'Teamwork',
  'Time Management',
  'Creativity',
  'Adaptability',
  'Self-Motivation',
  'Good Communication Skills',
  'Confident Speaking',
  'Public Speaking',
  'Presentation Skills',
  'Client Communication',
  'Continuous Learning',
];

const hobbies = [
  'Exploring New Technologies',
  'Learning New Skills',
  'Creative Designing',
  'Developing Personal Projects',
  'Problem Solving',
];

const highlights = [
  {
    icon: <BookOpen size={24} />,
    title: '3rd Year Student',
    desc: 'AI & Data Science',
  },
  {
    icon: <Target size={24} />,
    title: 'Aspiring',
    desc: 'Data Analyst',
  },
  {
    icon: <Code size={24} />,
    title: '10 Projects',
    desc: 'Completed',
  },
  {
    icon: <Briefcase size={24} />,
    title: 'Internship',
    desc: 'Web Development',
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title">
        <span className="text-gradient">About Me</span>
      </h2>

      <div className="about-content reveal active">
        <div className="about-intro-grid">
          <article className="about-text about-bio glass-card">
            <span className="about-eyebrow">DATA ANALYTICS · AI · INSIGHTS</span>
            <h3>Turning data into meaningful insights.</h3>
            <p>
              I am Nithiyasree.I, a B.Tech Artificial Intelligence and Data
              Science student passionate about Data Analytics, Data Science, and
              Artificial Intelligence.
            </p>
            <p>
              I enjoy transforming raw data into meaningful insights using
              Python, SQL, Excel, Tableau, and Power BI. I am interested in data
              visualization, statistical analysis, and developing practical
              technology solutions.
            </p>
            <p>
              I also explore freelancing opportunities and work on practical
              projects to improve my technical and professional skills.
            </p>
          </article>

          <aside className="about-objective glass-card">
            <div className="about-objective-icon">
              <Target size={22} />
            </div>
            <h3>Career Objective</h3>
            <p>
              To build a successful career as a Data Analyst, contribute to
              data-driven decision-making, and transform complex data into
              valuable business insights.
            </p>
          </aside>
        </div>

        <div className="about-highlights">
          {highlights.map((item) => (
            <div key={item.title} className="highlight-card glass-card">
              <div className="highlight-icon text-gradient">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="about-details-grid">
          <article className="about-detail-card glass-card">
            <div className="about-panel-heading">
              <span className="about-panel-icon"><LineChart size={21} /></span>
              <div>
                <h3>Technical Interests</h3>
                <p>Areas I enjoy exploring</p>
              </div>
            </div>
            <div className="about-chip-list">
              {interests.map((interest) => (
                <span key={interest} className="about-chip">{interest}</span>
              ))}
            </div>
          </article>

          <article className="about-detail-card glass-card">
            <div className="about-panel-heading">
              <span className="about-panel-icon"><Briefcase size={21} /></span>
              <div>
                <h3>My Strengths</h3>
                <p>How I approach my work</p>
              </div>
            </div>
            <div className="about-chip-list">
              {strengths.map((strength) => (
                <span key={strength} className="about-chip">{strength}</span>
              ))}
            </div>
          </article>
        </div>

        <div className="about-bottom-grid">
          <article className="about-detail-card glass-card">
            <div className="about-panel-heading">
              <span className="about-panel-icon"><BookOpen size={21} /></span>
              <div>
                <h3>Hobbies</h3>
                <p>What keeps me curious</p>
              </div>
            </div>
            <div className="about-chip-list">
              {hobbies.map((hobby) => (
                <span key={hobby} className="about-chip">{hobby}</span>
              ))}
            </div>
          </article>

          <article className="about-additional glass-card">
            <h3>Beyond the Classroom</h3>
            <p>
              I have hands-on experience developing practical projects using
              Python, SQL, and data visualization tools. I also explore
              freelancing opportunities and enjoy creating technology-based
              solutions. I am confident in communicating my ideas, presenting
              my work, collaborating with others, and learning new technologies.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
