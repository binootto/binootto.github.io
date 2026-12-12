import React from 'react';
import type { LocaleContent } from '../types/resume';

interface PlaygroundSectionProps {
  active: boolean;
  content: LocaleContent;
}

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({ active, content }) => {
  return (
    <section
      id="view-playground"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="playgroundHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.playgroundTag}</span>
            <h2 id="playgroundHeading" className="section-title">
              {content.playgroundHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.playgroundSubtitle}</p>
        </div>

        <div className="contact-grid">
          {content.playgroundItems.map((item) => (
            <div key={item.title} className="action-card">
              <div>
                <div className="role-top" style={{ marginBottom: '8px' }}>
                  <div className="action-card-title" style={{ marginBottom: 0 }}>
                    {item.title}
                  </div>
                  <span className="badge-completed">{item.badge}</span>
                </div>
                <div className="action-card-sub">{item.desc}</div>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`action-btn ${item.variant}`}
              >
                <span>{item.cta}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
