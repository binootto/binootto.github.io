import React from 'react';
import type { LocaleContent } from '../types/resume';

interface MicroProjectsSectionProps {
  active: boolean;
  content: LocaleContent;
}

export const MicroProjectsSection: React.FC<MicroProjectsSectionProps> = ({ active, content }) => {
  return (
    <section
      id="view-microprojects"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="microProjectsHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.microTag}</span>
            <h2 id="microProjectsHeading" className="section-title">
              {content.microHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.microSubtitle}</p>
        </div>

        <div className="contact-grid">
          {content.microProjects.map((project) => (
            <div key={project.title} className="action-card">
              <div>
                <div className="role-top" style={{ marginBottom: '8px' }}>
                  <div className="action-card-title" style={{ marginBottom: 0 }}>
                    {project.title}
                  </div>
                  <span className="badge-completed">{project.badge}</span>
                </div>
                <div className="action-card-sub">{project.summary}</div>
                <div className="tag-row" style={{ marginTop: '12px' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`action-btn ${project.variant}`}
                >
                  <span>{project.cta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {project.siteUrl && (
                  <a
                    href={project.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn"
                  >
                    <span>{project.siteCta || 'Site'}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
