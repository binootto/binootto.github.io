import React, { useState } from 'react';
import type { LocaleContent, TechDocTrack } from '../types/resume';

interface TechDocsSectionProps {
  active: boolean;
  content: LocaleContent;
}

export const TechDocsSection: React.FC<TechDocsSectionProps> = ({ active, content }) => {
  const [selectedTrack, setSelectedTrack] = useState<'all' | TechDocTrack['id']>('all');

  const visibleTracks =
    selectedTrack === 'all'
      ? content.techDocTracks
      : content.techDocTracks.filter((track) => track.id === selectedTrack);

  return (
    <section
      id="view-techdocs"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="techDocsHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.docsTag}</span>
            <h2 id="techDocsHeading" className="section-title">
              {content.docsHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.docsSubtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={content.docsHeading}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '22px',
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTrack === 'all'}
            className={`action-btn ${selectedTrack === 'all' ? 'green' : ''}`}
            style={{ width: 'auto', padding: '8px 14px', fontSize: '0.82rem' }}
            onClick={() => setSelectedTrack('all')}
          >
            <span>{content.docsAllTracksLabel}</span>
          </button>

          {content.techDocTracks.map((track) => {
            const isSelected = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`action-btn ${isSelected ? 'green' : ''}`}
                style={{ width: 'auto', padding: '8px 14px', fontSize: '0.82rem' }}
                onClick={() => setSelectedTrack(track.id)}
              >
                <span>{track.roleTitle}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {visibleTracks.map((track) => (
            <div key={track.id} className="sub-block">
              <div className="role-top" style={{ marginBottom: '8px' }}>
                <div className="sub-block-title" style={{ marginBottom: 0 }}>
                  {track.roleTitle}
                </div>
                <span className="badge-completed">{track.roleBadge}</span>
              </div>
              <p className="action-card-sub" style={{ marginBottom: '14px' }}>
                {track.roleSummary}
              </p>

              <div className="contact-grid">
                {track.docs.map((doc) => (
                  <div key={doc.title} className="action-card">
                    <div>
                      <div className="role-top" style={{ marginBottom: '8px' }}>
                        <div className="action-card-title" style={{ marginBottom: 0 }}>
                          {doc.title}
                        </div>
                        <span className="badge-completed">{doc.badge}</span>
                      </div>
                      <div className="action-card-sub">{doc.summary}</div>
                      <div className="tag-row" style={{ marginTop: '12px' }}>
                        {doc.deliverables.map((item) => (
                          <span key={item} className="tech-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`action-btn ${doc.variant}`}
                      >
                        <span>{doc.cta}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
