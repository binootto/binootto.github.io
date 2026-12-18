import React, { useState } from 'react';
import type { Language, LocaleContent } from '../types/resume';

interface Woodworking3dSectionProps {
  active: boolean;
  content: LocaleContent;
  lang?: Language;
}

const UI_LABELS: Record<
  Language,
  {
    specsTitle: string;
    modulesTitle: string;
    materialsTitle: string;
    showModules: string;
    hideModules: string;
  }
> = {
  en: {
    specsTitle: 'Technical Specifications',
    modulesTitle: 'Frontal & Lateral Module Architecture',
    materialsTitle: 'Timber, Steel & Finishes',
    showModules: 'Show module breakdown',
    hideModules: 'Hide module breakdown',
  },
  pt: {
    specsTitle: 'Ficha Técnica & Dimensões',
    modulesTitle: 'Arquitetura dos Módulos (Frontal & Lateral)',
    materialsTitle: 'Madeiras, Estrutura & Acabamentos',
    showModules: 'Ver arquitetura dos módulos',
    hideModules: 'Ocultar arquitetura dos módulos',
  },
  fr: {
    specsTitle: 'Fiche Technique & Dimensions',
    modulesTitle: 'Architecture des Modules (Façade & Côtés)',
    materialsTitle: 'Bois, Structure & Finitions',
    showModules: 'Afficher les modules',
    hideModules: 'Masquer les modules',
  },
  it: {
    specsTitle: 'Scheda Tecnica & Dimensioni',
    modulesTitle: 'Architettura dei Moduli (Frontale & Fianchi)',
    materialsTitle: 'Legni, Struttura & Finiture',
    showModules: 'Mostra architettura moduli',
    hideModules: 'Nascondi architettura moduli',
  },
  de: {
    specsTitle: 'Technische Daten & Maße',
    modulesTitle: 'Modulaufbau (Front & Seiten)',
    materialsTitle: 'Hölzer, Stahlrahmen & Oberflächen',
    showModules: 'Modulaufbau anzeigen',
    hideModules: 'Modulaufbau ausblenden',
  },
};

export const Woodworking3dSection: React.FC<Woodworking3dSectionProps> = ({
  active,
  content,
  lang = 'pt',
}) => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const labels = UI_LABELS[lang] || UI_LABELS.pt;

  const toggleCardModules = (title: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <section
      id="view-woodworking3d"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="woodworking3dHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.woodwork3dTag}</span>
            <h2 id="woodworking3dHeading" className="section-title">
              {content.woodwork3dHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.woodwork3dSubtitle}</p>
        </div>

        <div className="contact-grid">
          {content.woodwork3dItems.map((item) => {
            const isExpanded = Boolean(expandedCards[item.title]);

            return (
              <article
                key={item.title}
                className="action-card"
                style={{
                  gridColumn: '1 / -1',
                  gap: '18px',
                }}
              >
                {/* Top Header: Title, Badge, Summary & Immediate Side-by-Side CTAs */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '16px',
                  }}
                >
                  <div style={{ flex: '1 1 420px' }}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <h3 className="action-card-title" style={{ marginBottom: 0, fontSize: '1.16rem' }}>
                        {item.title}
                      </h3>
                      <span className="badge-completed">{item.badge}</span>
                    </div>
                    <p className="action-card-sub" style={{ margin: 0 }}>
                      {item.summary}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '10px',
                      flex: '0 1 auto',
                    }}
                  >
                    {item.siteUrl && (
                      <a
                        href={item.siteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn green"
                        style={{ width: 'auto', minWidth: '155px' }}
                      >
                        <span>{item.siteCta || 'Site'}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn"
                      style={{ width: 'auto', minWidth: '165px' }}
                    >
                      <span>{item.cta}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Structured 4-Column Technical Spec Grid */}
                {item.specs && item.specs.length > 0 && (
                  <div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                        marginBottom: '8px',
                        fontWeight: 600,
                      }}
                    >
                      {labels.specsTitle}
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '10px',
                      }}
                    >
                      {item.specs.map((spec) => (
                        <div
                          key={spec.label}
                          style={{
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '0.73rem',
                              color: 'var(--accent-sin)',
                              fontWeight: 600,
                              marginBottom: '3px',
                            }}
                          >
                            {spec.label}
                          </div>
                          <div
                            style={{
                              fontSize: '0.86rem',
                              color: 'var(--text-primary)',
                              fontWeight: 600,
                            }}
                          >
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Materials & Finishes Strip */}
                <div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                      marginBottom: '8px',
                      fontWeight: 600,
                    }}
                  >
                    {labels.materialsTitle}
                  </div>
                  <div className="tag-row">
                    {item.materials.map((mat) => (
                      <span key={mat} className="tech-pill">
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collapsible Module Breakdown */}
                {item.modules && item.modules.length > 0 && (
                  <div
                    style={{
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '12px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCardModules(item.title)}
                      aria-expanded={isExpanded}
                      style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '8px 14px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span>{isExpanded ? labels.hideModules : labels.showModules}</span>
                      <span aria-hidden="true">{isExpanded ? '▴' : '▾'}</span>
                    </button>

                    {isExpanded && (
                      <div style={{ marginTop: '12px' }}>
                        <div
                          style={{
                            fontSize: '0.74rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            color: 'var(--text-muted)',
                            marginBottom: '8px',
                            fontWeight: 600,
                          }}
                        >
                          {labels.modulesTitle}
                        </div>
                        <ul className="bullet-list" style={{ margin: 0 }}>
                          {item.modules.map((mod) => (
                            <li key={mod}>{mod}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
