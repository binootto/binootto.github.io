import React from 'react';
import { SPEED_STEPS } from '../data/content';
import type { LocaleContent } from '../types/resume';

interface TrigDockProps {
  isPlaying: boolean;
  speedIndex: number;
  focusMode: boolean;
  content: LocaleContent;
  onTogglePlay: () => void;
  onSpeedCycle: () => void;
  onToggleFocus: () => void;
}

export const TrigDock: React.FC<TrigDockProps> = ({
  isPlaying,
  speedIndex,
  focusMode,
  content,
  onTogglePlay,
  onSpeedCycle,
  onToggleFocus,
}) => {
  return (
    <aside className="trig-dock" aria-label="Jupiter and Europa simulation controls">
      <div className="dock-readout">
        <span className="dock-val-sin">JUPITER</span>
        <span className="dock-val-cos">EUROPA</span>
      </div>
      <button
        type="button"
        className={`dock-ctrl-btn ${!isPlaying ? 'active' : ''}`}
        title="Pause or play orbital simulation"
        onClick={onTogglePlay}
      >
        {isPlaying ? content.pauseLabel : content.playLabel}
      </button>
      <button
        type="button"
        className="dock-ctrl-btn"
        title="Cycle orbital speed"
        onClick={onSpeedCycle}
      >
        {SPEED_STEPS[speedIndex].toFixed(1)}x
      </button>
      <button
        type="button"
        className={`dock-ctrl-btn ${focusMode ? 'active' : ''}`}
        title="Toggle background focus mode"
        onClick={onToggleFocus}
      >
        {content.focusLabel}
      </button>
    </aside>
  );
};
