import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CliTerminalModal } from './components/CliTerminalModal';
import { Header } from './components/Header';
import { ToastBanner } from './components/ToastBanner';
import { TrigCanvasBackground } from './components/TrigCanvasBackground';
import { TrigDock } from './components/TrigDock';
import { CONTENT, SPEED_STEPS } from './data/content';
import { useToast } from './hooks/useToast';
import { ContactSection } from './pages/ContactSection';
import { ExperienceSection } from './pages/ExperienceSection';
import { HomeSection } from './pages/HomeSection';
import { ArchitecturesSection } from './pages/ArchitecturesSection';
import { MicroProjectsSection } from './pages/MicroProjectsSection';
import { Woodworking3dSection } from './pages/Woodworking3dSection';
import { PacketTracerSection } from './pages/PacketTracerSection';
import { PlaygroundSection } from './pages/PlaygroundSection';
import { StackSection } from './pages/StackSection';
import { TechDocsSection } from './pages/TechDocsSection';
import { Topography3dSection } from './pages/Topography3dSection';
import type { Language, ViewId } from './types/resume';

const HTML_LANG_MAP: Record<Language, string> = {
  en: 'en',
  pt: 'pt-BR',
  fr: 'fr',
  it: 'it',
  de: 'de',
};

const LANG_SWITCH_TOASTS: Record<Language, string> = {
  en: 'Language switched to English (EN)',
  pt: 'Idioma alterado para Português (PT)',
  fr: 'Langue changée en Français (FR)',
  it: 'Lingua cambiata in Italiano (IT)',
  de: 'Sprache auf Deutsch (DE) umgestellt',
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [lang, setLang] = useState<Language>('en');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIndex, setSpeedIndex] = useState(2);
  const [focusMode, setFocusMode] = useState(false);
  const [simHidden, setSimHidden] = useState(true);

  const [cliOpen, setCliOpen] = useState(false);
  const [cliMinimized, setCliMinimized] = useState(false);

  const { toast, showToast } = useToast(3200);

  const bigBangTriggerRef = useRef<((now: number) => void) | null>(null);

  useEffect(() => {
    document.body.classList.add('restricted-menu-mode');
    return () => {
      document.body.classList.remove('restricted-menu-mode');
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('focus-mode', focusMode);
  }, [focusMode]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG_MAP[lang];
  }, [lang]);

  const switchView = useCallback(
    (targetId: ViewId) => {
      if (focusMode && targetId !== 'home') {
        setFocusMode(false);
      }
      setActiveView(targetId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [focusMode]
  );

  const toggleFocusMode = useCallback(() => {
    setFocusMode((prev) => {
      const next = !prev;
      if (next) {
        setActiveView('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast(CONTENT[lang].toastFocus);
      }
      return next;
    });
  }, [lang, showToast]);

  const handleSpeedCycle = () => {
    const nextIdx = (speedIndex + 1) % SPEED_STEPS.length;
    setSpeedIndex(nextIdx);
    if (SPEED_STEPS[nextIdx] === 25.0 && bigBangTriggerRef.current) {
      bigBangTriggerRef.current(performance.now());
    }
  };

  const handleLanguageChange = (nextLang: Language) => {
    if (lang === nextLang) return;
    setLang(nextLang);
    showToast(LANG_SWITCH_TOASTS[nextLang]);
  };

  const openCliModal = useCallback(() => {
    setCliMinimized(false);
    setCliOpen(true);
  }, []);

  const closeCliModal = useCallback(() => {
    setCliMinimized(false);
    setCliOpen(false);
  }, []);

  const minimizeCliModal = useCallback(() => {
    setCliOpen(false);
    setCliMinimized(true);
  }, []);

  const t = CONTENT[lang];

  return (
    <div id="resumeAppRoot">
      <TrigCanvasBackground
        activeView={activeView}
        isPlaying={isPlaying}
        speedIndex={speedIndex}
        lang={lang}
        simHidden={simHidden}
        bigBangTriggerRef={bigBangTriggerRef}
        showToast={showToast}
      />

      <Header
        activeView={activeView}
        lang={lang}
        content={t}
        onSwitchView={switchView}
        onLanguageChange={handleLanguageChange}
      />

      <main className="main-stage">
        <HomeSection
          active={activeView === 'home'}
          content={t}
          onSwitchView={switchView}
          onOpenCli={openCliModal}
        />

        <ExperienceSection active={activeView === 'experience'} content={t} />

        <StackSection active={activeView === 'stack'} content={t} />

        <ArchitecturesSection active={activeView === 'architectures'} content={t} lang={lang} onSwitchView={switchView} />

        <MicroProjectsSection active={activeView === 'microprojects'} content={t} />

        <Woodworking3dSection active={activeView === 'woodworking3d'} content={t} lang={lang} />

        <TechDocsSection active={activeView === 'techdocs'} content={t} />

        <PacketTracerSection
          active={activeView === 'packettracer'}
          content={t}
          lang={lang}
          onSwitchView={switchView}
        />

        <PlaygroundSection active={activeView === 'playground'} content={t} />

        <Topography3dSection active={activeView === 'topo3d'} lang={lang} />

        <ContactSection
          active={activeView === 'contact'}
          lang={lang}
          content={t}
          showToast={showToast}
        />
      </main>

      <TrigDock
        isPlaying={isPlaying}
        speedIndex={speedIndex}
        focusMode={focusMode}
        simHidden={simHidden}
        lang={lang}
        content={t}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onSpeedCycle={handleSpeedCycle}
        onToggleFocus={toggleFocusMode}
        onToggleHidden={() => setSimHidden((prev) => !prev)}
      />

      <ToastBanner message={toast.message} visible={toast.visible} />

      <CliTerminalModal
        lang={lang}
        cliOpen={cliOpen}
        cliMinimized={cliMinimized}
        onOpen={openCliModal}
        onClose={closeCliModal}
        onMinimize={minimizeCliModal}
        onNavigateSection={switchView}
      />
    </div>
  );
}
