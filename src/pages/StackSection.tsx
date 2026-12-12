import React from 'react';
import type { LocaleContent } from '../types/resume';

interface StackSectionProps {
  active: boolean;
  content: LocaleContent;
}

export const StackSection: React.FC<StackSectionProps> = ({ active, content }) => {
  return (
    <section
      id="view-stack"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="stackHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.stackTag}</span>
            <h2 id="stackHeading" className="section-title">
              {content.stackHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.stackSubtitle}</p>
        </div>

        <div className="stack-grid">
          <div className="sub-block">
            <div className="sub-block-title">
              <span>{content.stackSection.skillsTitle}</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {content.stackSection.skillsBadge}
              </span>
            </div>
            {content.stackSection.skillGroups.map((group) => (
              <div key={group.label} className="skill-group">
                <span className="skill-group-label">{group.label}</span>
                <div className="skill-chips">
                  {group.chips.map((chip) => (
                    <span key={chip} className="skill-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="sub-block">
            <div className="sub-block-title">
              <span>{content.stackSection.eduTitle}</span>
              <span style={{ color: 'var(--accent-cos)' }}>
                {content.stackSection.eduBadge}
              </span>
            </div>
            {content.stackSection.degrees.map((deg) => (
              <div key={deg.degree} className="edu-item">
                <div className="edu-degree">{deg.degree}</div>
                <div className="edu-meta">
                  <span>{deg.period}</span>
                  <span className={deg.ongoing ? 'badge-ongoing' : 'badge-completed'}>
                    {deg.status}
                  </span>
                </div>
                <div className="edu-details">
                  <span>
                    <strong>{deg.focusLabel}</strong> {deg.focusText}
                  </span>
                  <span className="highlight-line">
                    <strong>{deg.highlightLabel}</strong> {deg.highlightText}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="sub-block">
            <div className="sub-block-title">
              <span>{content.stackSection.addTitle}</span>
              <span style={{ color: 'var(--accent-gold)' }}>
                {content.stackSection.addBadge}
              </span>
            </div>
            {content.stackSection.additional.map((add) => (
              <div key={add.title} className="edu-item">
                <div className="edu-degree">{add.title}</div>
                <div className="edu-meta">
                  <span>{add.meta}</span>
                  <span className={add.ongoing ? 'badge-ongoing' : 'badge-completed'}>
                    {add.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
