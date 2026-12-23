import React from 'react';
import {
  Building,
  Calendar,
  Code2,
  FileBadge,
  Presentation,
} from 'lucide-react';
import './Achievements.css';

const Achievements = () => (
  <section id="achievements" className="section">
    <h2 className="section-title">
      <span className="text-gradient">Achievements & Participation</span>
    </h2>

    <div className="achievements-grid reveal active">
      <article className="achievement-card glass-card">
        <div className="achievement-header">
          <div className="achievement-icon text-gradient" aria-hidden="true">
            <Code2 size={26} />
          </div>
          <div>
            <p className="achievement-category">National Level Technical Fest</p>
            <h3>HACKZEN'26</h3>
          </div>
        </div>
        <p className="achievement-description">
          Participated in the national-level technical fest, representing
          Kathir College of Engineering and engaging with technical activities
          and innovation.
        </p>
        <div className="achievement-meta">
          <span>
            <Building size={15} aria-hidden="true" />
            Department of Artificial Intelligence and Data Science, PPG
            Institute of Technology
          </span>
          <span>
            <Calendar size={15} aria-hidden="true" />
            2026
          </span>
        </div>
        <div className="achievement-recognition">
          <FileBadge size={16} aria-hidden="true" />
          <span>Participation · Certificate of Appreciation</span>
        </div>
      </article>

      <article className="achievement-card achievement-featured glass-card">
        <div className="achievement-header">
          <div className="achievement-icon text-gradient" aria-hidden="true">
            <Presentation size={26} />
          </div>
          <div>
            <p className="achievement-category">National Level Conference</p>
            <h3>NCSARCET 2026</h3>
          </div>
        </div>
        <p className="achievement-conference-name">
          National Conference on Smart Technologies, Artificial Intelligence,
          Robotics, Cybernetics &amp; Emerging Technologies
        </p>
        <p className="achievement-description">
          Presented a technical research paper on applying AI-based video
          analytics to existing CCTV infrastructure for border surveillance.
        </p>
        <blockquote className="achievement-paper-title">
          “AI-Based Intelligent Video Analytics Platform for Border
          Surveillance Using Existing CCTV Infrastructure”
        </blockquote>
        <div className="achievement-meta">
          <span>
            <Building size={15} aria-hidden="true" />
            Dhanalakshmi Srinivasan College of Engineering (Autonomous),
            Coimbatore · IEEE
          </span>
          <span>
            <Calendar size={15} aria-hidden="true" />
            09 September 2026
          </span>
        </div>
        <div className="achievement-recognition">
          <FileBadge size={16} aria-hidden="true" />
          <span>National Level Technical Paper Presentation · Certificate</span>
        </div>
      </article>
    </div>
  </section>
);

export default Achievements;
