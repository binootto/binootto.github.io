import React, { useState, useRef, useEffect } from 'react';
import { BrandLogoSvg, GlobeSvg } from './Icons';
import { useEscapeKey } from '../hooks/useEscapeKey';
import type { Language, LocaleContent, ViewId } from '../types/resume';

interface HeaderProps {
  activeView: ViewId;
  lang: Language;
  content: LocaleContent;
  onSwitchView: (targetId: ViewId) => void;
  onLanguageChange: (nextLang: Language) => void;
}

const LANGUAGE_OPTIONS: { code: Language; short: string; label: string; badge: string }[] = [
  { code: 'en', short: 'EN', label: 'English', badge: 'EN-US' },
  { code: 'pt', short: 'PT', label: 'Português', badge: 'PT-BR' },
  { code: 'fr', short: 'FR', label: 'Français', badge: 'FR-FR' },
  { code: 'it', short: 'IT', label: 'Italiano', badge: 'IT-IT' },
  { code: 'de', short: 'DE', label: 'Deutsch', badge: 'DE-DE' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  lang,
  content,
  onSwitchView,
  onLanguageChange,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const langWrapperRef = useRef<HTMLDivElement | null>(null);
  const langBtnRef = useRef<HTMLButtonElement | null>(null);

  useEscapeKey(menuOpen, () => {
    setMenuOpen(false);
    toggleBtnRef.current?.focus();
  });

  useEscapeKey(langMenuOpen, () => {
    setLangMenuOpen(false);
    langBtnRef.current?.focus();
  });

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (langWrapperRef.current && !langWrapperRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [langMenuOpen]);

  const localeForSort = lang === 'pt' ? 'pt-BR' : lang;

  const pinnedTopOptions: { id: ViewId; label: string }[] = [
    { id: 'home', label: content.navHome },
    { id: 'contact', label: content.navContact },
    { id: 'experience', label: content.navExperience },
    { id: 'stack', label: content.navStack },
    { id: 'architectures', label: content.navArchitectures },
  ];

  const otherMenuOptions: { id: ViewId; label: string }[] = [
    {
      id: 'microprojects',
      label:
        lang === 'pt'
          ? 'Ferramentas Utilitárias'
          : lang === 'fr'
            ? 'Outils Utilitaires'
            : lang === 'it'
              ? 'Strumenti di Utilità'
              : lang === 'de'
                ? 'Nützliche Tools'
                : 'Utility Tools',
    },
    {
      id: 'woodworking3d',
      label:
        lang === 'pt'
          ? 'Marcenaria 3D'
          : lang === 'fr'
            ? 'Menuiserie 3D'
            : lang === 'it'
              ? 'Falegnameria 3D'
              : lang === 'de'
                ? '3D-Schreinerei'
                : '3D Woodworking',
    },
    {
      id: 'techdocs',
      label:
        lang === 'pt'
          ? 'Documentos Técnicos'
          : lang === 'fr'
            ? 'Docs Techniques'
            : lang === 'it'
              ? 'Documenti Tecnici'
              : lang === 'de'
                ? 'Technische Doku'
                : 'Technical Docs',
    },
    { id: 'playground', label: content.navPlayground },
    {
      id: 'topo3d',
      label:
        lang === 'pt'
          ? 'Topografia 3D'
          : lang === 'fr'
            ? 'Topographie 3D'
            : lang === 'it'
              ? 'Topografia 3D'
              : lang === 'de'
                ? '3D-Topografie'
                : '3D Topography',
    },
  ];

  const menuOptions: { id: ViewId; label: string }[] = [
    ...pinnedTopOptions,
    ...[...otherMenuOptions].sort((a, b) =>
      a.label.localeCompare(b.label, localeForSort, { sensitivity: 'base' })
    ),
  ];

  const currentLang = LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0];

  const handleSelectOption = (targetId: ViewId) => {
    setMenuOpen(false);
    onSwitchView(targetId);
  };

  useEffect(() => {
    const handleViewportChange = () => {
      if (window.innerWidth <= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleViewportChange);
    return () => window.removeEventListener('resize', handleViewportChange);
  }, []);

  return (
    <header className="site-header">
      <div className="brand-group">
        <button
          type="button"
          className="brand-logo"
          onClick={() => onSwitchView('home')}
          aria-label={content.navHome}
        >
          <span className="brand-badge-icon">
            <BrandLogoSvg />
          </span>
          <span className="brand-monogram">
            LMB <span>//</span> BINOTTO
          </span>
        </button>
        <span className="resume-pill">{content.resumePill}</span>
      </div>

      <div className="header-controls">
        <div className="menu-dropdown-wrapper" ref={wrapperRef}>
          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-toggle-btn"
            aria-expanded={menuOpen}
            aria-controls="initialMenuPanel"
            aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-hamburger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>

          <nav
            id="initialMenuPanel"
            className={`menu-dropdown-panel ${menuOpen ? 'open' : ''}`}
            aria-label="Menu"
          >
            <ul className="menu-dropdown-list">
              {menuOptions.map((option) => (
                <li key={option.id}>
                  <button
                    type="button"
                    className={`menu-dropdown-btn ${activeView === option.id ? 'active' : ''}`}
                    onClick={() => handleSelectOption(option.id)}
                  >
                    <span>{option.label}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="lang-selector-wrapper" ref={langWrapperRef}>
          <button
            ref={langBtnRef}
            type="button"
            className={`lang-selector-btn ${langMenuOpen ? 'open' : ''}`}
            aria-haspopup="listbox"
            aria-expanded={langMenuOpen}
            aria-label={`Language: ${currentLang.label}`}
            onClick={() => setLangMenuOpen((prev) => !prev)}
          >
            <GlobeSvg />
            <span className="lang-selector-code">{currentLang.short}</span>
            <span className="lang-selector-caret" aria-hidden="true">
              ▾
            </span>
          </button>

          {langMenuOpen && (
            <ul
              className="lang-dropdown-menu"
              role="listbox"
              aria-label="Select language"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = option.code === lang;
                return (
                  <li key={option.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`lang-option-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => {
                        onLanguageChange(option.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      <span className="lang-option-main">
                        <span className="lang-option-code">{option.short}</span>
                        <span className="lang-option-name">{option.label}</span>
                      </span>
                      <span className="lang-option-badge">
                        {isSelected ? '✓' : option.badge}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
};
