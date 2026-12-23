import React from 'react';
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import './Education.css';

const semesters = [
  { semester: 'Semester 1', cgpa: '7.26' },
  { semester: 'Semester 2', cgpa: '8.14' },
  { semester: 'Semester 3', cgpa: '7.91' },
  { semester: 'Semester 4', cgpa: '8.07' },
];

const schoolEducation = [
  {
    level: 'HIGHER SECONDARY · 12TH',
    title: 'Higher Secondary Education',
    group: 'Mathematics – Computer Science',
    percentage: '71.66%',
    year: '2024',
  },
  {
    level: 'SECONDARY · 10TH',
    title: 'Secondary Education',
    group: null,
    percentage: '57%',
    year: '2021',
  },
];

const Education = () => {
  return (
    <section id="education" className="section">
      <h2 className="section-title">
        <span className="text-gradient">My Education</span>
      </h2>

      <div className="education-timeline reveal active">
        <div className="education-timeline-item college-item">
          <div className="education-marker college-marker" aria-hidden="true">
            <GraduationCap size={19} />
          </div>
          <article className="education-card college-card glass-card">
            <div className="education-card-heading">
              <span className="education-level">COLLEGE EDUCATION</span>
              <span className="education-status">
                <span className="education-status-dot" aria-hidden="true" />
                Currently Pursuing · 3rd Year
              </span>
            </div>

            <h3>B.Tech Artificial Intelligence and Data Science</h3>
            <h4 className="education-institution">Kathir College of Engineering</h4>

            <div className="education-details">
              <span className="education-detail">
                <MapPin size={16} aria-hidden="true" />
                Neelambur, Coimbatore, Tamil Nadu
              </span>
              <span className="education-detail">
                <Calendar size={16} aria-hidden="true" />
                2024 – 2028
              </span>
            </div>

            <div className="semester-section">
              <div className="semester-heading">
                <div>
                  <h4>Semester-wise CGPA</h4>
                  <p>Academic performance by semester</p>
                </div>
                <Award size={20} aria-hidden="true" />
              </div>
              <div className="semester-grid">
                {semesters.map((item) => (
                  <div key={item.semester} className="semester-card">
                    <span className="semester-name">{item.semester}</span>
                    <span className="semester-cgpa">{item.cgpa}</span>
                    <span className="semester-label">CGPA</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {schoolEducation.map((education) => (
          <div key={education.level} className="education-timeline-item school-item">
            <div className="education-marker school-marker" aria-hidden="true">
              <BookOpen size={17} />
            </div>
            <article className="education-card school-card glass-card">
              <span className="education-level">{education.level}</span>
              <h3>{education.title}</h3>
              <h4 className="education-institution">Government Higher Secondary School</h4>
              {education.group && (
                <p className="education-group">{education.group}</p>
              )}

              <div className="education-details">
                <span className="education-detail">
                  <MapPin size={16} aria-hidden="true" />
                  Arasur, Coimbatore, Tamil Nadu
                </span>
              </div>

              <div className="school-results">
                <span className="school-percentage">
                  <Award size={17} aria-hidden="true" />
                  <strong>{education.percentage}</strong>
                  <span>Percentage</span>
                </span>
                <span className="school-year">
                  <Calendar size={16} aria-hidden="true" />
                  Passed {education.year}
                </span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
