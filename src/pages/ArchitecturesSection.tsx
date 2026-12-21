import React from 'react';
import type { Language, LocaleContent, ViewId } from '../types/resume';

interface ArchitecturesSectionProps {
  active: boolean;
  content: LocaleContent;
  lang: Language;
  onSwitchView: (targetId: ViewId) => void;
}

const PACKET_TRACER_CARD_TEXT: Record<
  Language,
  { title: string; badge: string; summary: string; cta: string }
> = {
  pt: {
    title: 'Simulações Cisco Packet Tracer',
    badge: 'Interativo',
    summary:
      'Topologias de rede, roteamento, switching, VLANs, wireless e IoT modeladas e simuladas no Cisco Packet Tracer.',
    cta: 'Abrir Simulações',
  },
  en: {
    title: 'Cisco Packet Tracer Simulations',
    badge: 'Interactive',
    summary:
      'Network topologies, routing, switching, VLANs, wireless, and IoT labs modeled and simulated in Cisco Packet Tracer.',
    cta: 'Open Simulations',
  },
  fr: {
    title: 'Simulations Cisco Packet Tracer',
    badge: 'Interactif',
    summary:
      'Topologies réseau, routage, commutation, VLAN, sans-fil et IoT modélisés et simulés dans Cisco Packet Tracer.',
    cta: 'Ouvrir les Simulations',
  },
  it: {
    title: 'Simulazioni Cisco Packet Tracer',
    badge: 'Interattivo',
    summary:
      'Topologie di rete, routing, switching, VLAN, wireless e IoT modellate e simulate in Cisco Packet Tracer.',
    cta: 'Apri Simulazioni',
  },
  de: {
    title: 'Cisco Packet Tracer Simulationen',
    badge: 'Interaktiv',
    summary:
      'Netzwerktopologien, Routing, Switching, VLANs, Wireless und IoT in Cisco Packet Tracer modelliert und simuliert.',
    cta: 'Simulationen öffnen',
  },
};

export const ArchitecturesSection: React.FC<ArchitecturesSectionProps> = ({
  active,
  content,
  lang,
  onSwitchView,
}) => {
  const ptCard = PACKET_TRACER_CARD_TEXT[lang];

  return (
    <section
      id="view-architectures"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="architecturesHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.archTag}</span>
            <h2 id="architecturesHeading" className="section-title">
              {content.archHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.archSubtitle}</p>
        </div>

        <div className="contact-grid">
          {content.archProjects.map((project) => (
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

          <div className="action-card">
            <div>
              <div className="role-top" style={{ marginBottom: '8px' }}>
                <div className="action-card-title" style={{ marginBottom: 0 }}>
                  {ptCard.title}
                </div>
                <span className="badge-completed">{ptCard.badge}</span>
              </div>
              <div className="action-card-sub">{ptCard.summary}</div>
              <div className="tag-row" style={{ marginTop: '12px' }}>
                {['Cisco Packet Tracer', 'Routing', 'Switching', 'VLANs', 'IoT'].map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                type="button"
                className="action-btn"
                onClick={() => onSwitchView('packettracer')}
              >
                <span>{ptCard.cta}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
