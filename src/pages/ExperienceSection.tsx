import React from 'react';
import type { LocaleContent } from '../types/resume';

interface ExperienceSectionProps {
  active: boolean;
  content: LocaleContent;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ active, content }) => {
  return (
    <section
      id="view-experience"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="experienceHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.expTag}</span>
            <h2 id="experienceHeading" className="section-title">
              {content.experienceHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.expSubtitle}</p>
        </div>

        <div className="timeline-list">
          {content.experiences.map((role, idx) => (
            <article
              key={`${role.title}-${idx}`}
              className={`timeline-card ${role.highlight ? 'highlight-emerald' : ''}`}
              style={{ '--card-accent': role.accent } as React.CSSProperties}
            >
              <div className="role-top">
                <h3 className="role-title">{role.title}</h3>
                <span className="role-period" style={role.periodStyle}>
                  {role.period}
                </span>
              </div>
              <div className="role-company">
                <span>{role.company}</span>
              </div>
              <ul className="role-bullets">
                {role.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
              <div className="tag-row">
                {role.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
