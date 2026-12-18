import React from 'react';
import { SPEED_STEPS } from '../data/content';
import type { Language, LocaleContent } from '../types/resume';

interface TrigDockProps {
  isPlaying: boolean;
  speedIndex: number;
  focusMode: boolean;
  simHidden: boolean;
  lang: Language;
  content: LocaleContent;
  onTogglePlay: () => void;
  onSpeedCycle: () => void;
  onToggleFocus: () => void;
  onToggleHidden: () => void;
}

const TOGGLE_LABELS: Record<Language, { hide: string; show: string }> = {
  pt: { hide: 'Ocultar', show: 'Mostrar' },
  en: { hide: 'Hide', show: 'Show' },
  fr: { hide: 'Masquer', show: 'Afficher' },
  it: { hide: 'Nascondi', show: 'Mostra' },
  de: { hide: 'Ausblenden', show: 'Anzeigen' },
};

export const TrigDock: React.FC<TrigDockProps> = ({
  isPlaying,
  speedIndex,
  focusMode,
  simHidden,
  lang,
  content,
  onTogglePlay,
  onSpeedCycle,
  onToggleFocus,
  onToggleHidden,
}) => {
  const labels = TOGGLE_LABELS[lang];
  const disabledStyle: React.CSSProperties | undefined = simHidden
    ? { opacity: 0.4, pointerEvents: 'none', cursor: 'not-allowed' }
    : undefined;

  return (
    <aside className="trig-dock" aria-label="Jupiter and Europa simulation controls">
      <div className="dock-readout" style={simHidden ? { opacity: 0.45 } : undefined}>
        <span className="dock-val-sin">JUPITER</span>
        <span className="dock-val-cos">EUROPA</span>
      </div>
      <button
        type="button"
        className={`dock-ctrl-btn ${!isPlaying ? 'active' : ''}`}
        title="Pause or play orbital simulation"
        disabled={simHidden}
        aria-disabled={simHidden}
        style={disabledStyle}
        onClick={onTogglePlay}
      >
        {isPlaying ? content.pauseLabel : content.playLabel}
      </button>
      <button
        type="button"
        className="dock-ctrl-btn"
        title="Cycle orbital speed"
        disabled={simHidden}
        aria-disabled={simHidden}
        style={disabledStyle}
        onClick={onSpeedCycle}
      >
        {SPEED_STEPS[speedIndex].toFixed(1)}x
      </button>
      <button
        type="button"
        className={`dock-ctrl-btn ${focusMode ? 'active' : ''}`}
        title="Toggle background focus mode"
        disabled={simHidden}
        aria-disabled={simHidden}
        style={disabledStyle}
        onClick={onToggleFocus}
      >
        {content.focusLabel}
      </button>
      <button
        type="button"
        className={`dock-ctrl-btn ${simHidden ? 'active' : ''}`}
        title="Show or hide Jupiter, Europa and spacecraft animations"
        onClick={onToggleHidden}
      >
        {simHidden ? labels.show : labels.hide}
      </button>
    </aside>
  );
};
