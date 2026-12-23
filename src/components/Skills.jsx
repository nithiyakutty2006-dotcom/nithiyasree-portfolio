import React from 'react';
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Database,
  FileSpreadsheet,
  LineChart,
  PanelsTopLeft,
} from 'lucide-react';
import './Skills.css';

const skillCategories = [
  {
    number: '01',
    title: 'Programming Languages',
    icon: <Code2 size={22} />,
    skills: ['Python', 'Java'],
  },
  {
    number: '02',
    title: 'Data Analysis',
    icon: <LineChart size={22} />,
    skills: ['Pandas', 'NumPy', 'Statistics', 'Data Cleaning', 'Exploratory Data Analysis (EDA)'],
  },
  {
    number: '03',
    title: 'Data Visualization',
    icon: <ChartNoAxesCombined size={22} />,
    skills: ['Matplotlib', 'Tableau', 'Power BI', 'Data Visualization', 'Dashboard Development'],
  },
  {
    number: '04',
    title: 'Database Management',
    icon: <Database size={22} />,
    skills: ['SQL', 'MySQL'],
  },
  {
    number: '05',
    title: 'Spreadsheet Tools',
    icon: <FileSpreadsheet size={22} />,
    skills: ['Microsoft Excel'],
  },
  {
    number: '06',
    title: 'GUI Development',
    icon: <PanelsTopLeft size={22} />,
    skills: ['Tkinter', 'CustomTkinter'],
  },
  {
    number: '07',
    title: 'Emerging Technologies',
    icon: <BrainCircuit size={22} />,
    skills: ['Artificial Intelligence', 'Machine Learning'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <h2 className="section-title">
        <span className="text-gradient">My Technical Skills</span>
      </h2>
      <p className="skills-subtitle">
        Technologies and tools I use to analyze data, build applications, and
        explore intelligent solutions.
      </p>

      <div className="skills-grid reveal active" aria-label="Skills by category">
        {skillCategories.map((category) => (
          <article key={category.title} className="skill-card glass-card">
            <div className="skill-card-top">
              <span className="skill-icon" aria-hidden="true">{category.icon}</span>
              <span className="skill-index" aria-hidden="true">{category.number}</span>
            </div>
            <h3>{category.title}</h3>
            <ul className="skill-tags">
              {category.skills.map((skill) => (
                <li key={skill} className="skill-tag">
                  <span className="skill-name">{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
