import React from 'react';
import type { LocaleContent, ViewId } from '../types/resume';

interface HomeSectionProps {
  active: boolean;
  content: LocaleContent;
  onSwitchView: (targetId: ViewId) => void;
  onOpenCli: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  active,
  content,
  onSwitchView,
  onOpenCli,
}) => {
  return (
    <section
      id="view-home"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="heroHeading"
    >
      <div className="hero-wrapper">
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          <span>{content.heroLocation}</span>
        </div>

        <h1 id="heroHeading" className="hero-statement">
          <span className="line-block">{content.heroLine1}</span>
          <span className="line-block">
            <span className="curious-highlight">{content.heroLine2}</span>
          </span>
          <span className="line-block continue-subtle">{content.heroLine3}</span>
        </h1>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-explore"
            onClick={() => onSwitchView('experience')}
          >
            <span>{content.btnExploreText}</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => onSwitchView('stack')}
          >
            <span>{content.btnStackText}</span>
          </button>
          <button
            type="button"
            className="btn-cli"
            onClick={onOpenCli}
            aria-haspopup="dialog"
            aria-controls="cliModalOverlay"
          >
            <span className="btn-cli-prompt">&gt;_</span>
            <span>{content.btnCliText}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
