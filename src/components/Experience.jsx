import React from 'react';
import {
  Briefcase,
  Building,
  Calendar,
  Code2,
  Laptop,
  MapPin,
} from 'lucide-react';
import './Experience.css';

const internships = [
  {
    title: 'Web Development Intern',
    organization: 'InternPe',
    category: 'Internship',
    icon: Briefcase,
    status: 'Successfully Completed',
    statusType: 'completed',
    details: [
      { label: 'Duration', value: '15 December 2025 – 28 December 2025', icon: Calendar },
      { label: 'Mode', value: 'Online', icon: MapPin },
    ],
    description:
      'Completed a two-week Web Development internship, gaining practical exposure to web development and improving programming skills.',
  },
  {
    title: 'Business Analyst Intern',
    organization: 'Smartyugam Academy',
    category: 'Internship',
    icon: Briefcase,
    status: 'Currently Ongoing',
    statusType: 'current',
    details: [
      { label: 'Duration', value: '07 December 2026 – 03 January 2027', icon: Calendar },
      { label: 'Mode', value: 'Offline', icon: MapPin },
    ],
    description:
      'Business Analyst internship focused on gaining practical exposure to business analysis and professional working environments.',
  },
];

const freelanceExperience = [
  {
    title: 'Freelance Web Developer',
    category: 'Freelance Experience',
    icon: Laptop,
    details: [
      { label: 'Period', value: '2025 – 2026', icon: Calendar },
      { label: 'Type', value: 'Freelance / Independent Projects', icon: Code2 },
    ],
    description:
      'Developed and deployed a complete e-commerce website for a clothing business based on client requirements and delivered it to the customer. Also developed an independent jewellery shopping website.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
];

const sections = [
  { id: 'experience', title: 'Internships', entries: internships },
  { id: 'freelance', title: 'Freelance Experience', entries: freelanceExperience },
];

const Experience = () => (
  <>
    {sections.map((section) => (
      <section id={section.id} className="section experience-section" key={section.id}>
        <h2 className="section-title">
          <span className="text-gradient">{section.title}</span>
        </h2>

        <div className="experience-timeline reveal active">
          {section.entries.map((experience) => {
            const Icon = experience.icon;

            return (
              <article className="experience-entry" key={experience.title}>
                <div className="experience-marker" aria-hidden="true">
                  <Icon size={20} />
                </div>

                <div className="experience-card">
                  <div className="experience-card-header">
                    <div className="experience-heading">
                      <span className="experience-category">{experience.category}</span>
                      <h3 className="experience-role">{experience.title}</h3>
                      {experience.organization && (
                        <p className="experience-company">
                          <Building size={15} aria-hidden="true" />
                          {experience.organization}
                        </p>
                      )}
                    </div>
                    {experience.status && (
                      <span className={`experience-status experience-status-${experience.statusType}`}>
                        {experience.status}
                      </span>
                    )}
                  </div>

                  <div className="experience-details">
                    {experience.details.map((detail) => {
                      const DetailIcon = detail.icon;

                      return (
                        <span className="experience-detail" key={detail.label}>
                          <DetailIcon size={15} aria-hidden="true" />
                          <span>
                            <strong>{detail.label}:</strong> {detail.value}
                          </span>
                        </span>
                      );
                    })}
                  </div>

                  <p className="experience-description">{experience.description}</p>

                  {experience.technologies && (
                    <div className="experience-technologies" aria-label="Technologies">
                      {experience.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    ))}
  </>
);

export default Experience;
