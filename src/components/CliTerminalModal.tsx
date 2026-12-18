import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  AVAILABLE_COMMANDS,
  CONTENT,
  SECTION_ALIASES,
  escapeHtml,
} from '../data/content';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { evaluateMiniPython } from '../services/miniPython';
import type { CliEntry, Language, ViewId } from '../types/resume';

interface CliTerminalModalProps {
  lang: Language;
  cliOpen: boolean;
  cliMinimized: boolean;
  onOpen: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onNavigateSection: (targetId: ViewId) => void;
}

const resolveDynamicEntryHtml = (
  entry: CliEntry,
  t: (typeof CONTENT)[Language]
): string => {
  switch (entry.dynamicKey) {
    case 'welcome':
      return t.cliWelcome;
    case 'help':
      return t.cliHelp;
    case 'whoami':
      return t.cliWhoami;
    case 'experience':
      return t.cliExperience;
    case 'stack':
      return t.cliStack;
    case 'education':
      return t.cliEducation;
    case 'architectures':
      return t.cliArchitectures;
    case 'utilitytools':
      return t.cliMicroProjects;
    case 'woodworking3d':
      return t.cliWoodworking3d;
    case 'docs':
      return t.cliTechDocs;
    case 'packettracer':
      return t.cliPacketTracer;
    case 'gamedev':
      return t.cliPlayground;
    case 'topography':
      return t.cliTopography;
    case 'contact':
      return t.cliContact;
    case 'sudo-hire':
      return t.cliSudoHire;
    case 'coffee':
      return t.cliCoffee;
    case 'matrix-on':
      return t.cliMatrixOn;
    case 'matrix-off':
      return t.cliMatrixOff;
    case 'python-banner':
      return t.cliPythonBanner;
    case 'rm-rf-alert':
      return t.cliRmRfAlert;
    case 'rm-rf-restored':
      return t.cliRmRfRestored;
    case 'goto-usage':
      return t.cliGotoUsage;
    case 'goto-success':
      return t.cliGotoSuccess(entry.dynamicArg || 'home');
    case 'not-found':
      return t.cliNotFound(escapeHtml(entry.dynamicArg || ''));
    default:
      return entry.responseHtml;
  }
};

export const CliTerminalModal: React.FC<CliTerminalModalProps> = ({
  lang,
  cliOpen,
  cliMinimized,
  onOpen,
  onClose,
  onMinimize,
  onNavigateSection,
}) => {
  const [cliMaximized, setCliMaximized] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [pythonMode, setPythonMode] = useState(false);
  const [cliInputVal, setCliInputVal] = useState('');
  const [cliEntries, setCliEntries] = useState<CliEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState(-1);

  const cliInitializedRef = useRef(false);
  const isDestroyAnimatingRef = useRef(false);
  const cliBodyRef = useRef<HTMLDivElement | null>(null);
  const cliInputRef = useRef<HTMLInputElement | null>(null);

  const appendCliBlock = useCallback(
    (
      commandText: string | null,
      responseHtml: string,
      promptOverride?: string,
      dynamicKey?: string,
      dynamicArg?: string
    ) => {
      setCliEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          commandText,
          responseHtml,
          promptText: promptOverride || 'guest@binotto:~$',
          dynamicKey,
          dynamicArg,
        },
      ]);
    },
    []
  );

  useEffect(() => {
    if (cliOpen && !cliInitializedRef.current) {
      appendCliBlock(null, CONTENT[lang].cliWelcome, undefined, 'welcome');
      cliInitializedRef.current = true;
    }
    if (cliOpen) {
      requestAnimationFrame(() => {
        cliInputRef.current?.focus();
      });
    }
  }, [appendCliBlock, cliOpen, lang]);

  useEffect(() => {
    if (cliBodyRef.current) {
      cliBodyRef.current.scrollTop = cliBodyRef.current.scrollHeight;
    }
  }, [cliEntries, cliOpen]);

  const handleClose = useCallback(() => {
    setCliMaximized(false);
    onClose();
  }, [onClose]);

  useEscapeKey(cliOpen || cliMinimized, handleClose);

  const toggleCliMaximize = () => {
    if (cliMinimized) {
      setCliMaximized(false);
      onOpen();
      return;
    }
    setCliMaximized((prev) => !prev);
    requestAnimationFrame(() => {
      cliInputRef.current?.focus();
    });
  };

  const runDestroyIllusion = useCallback(() => {
    if (isDestroyAnimatingRef.current) return;
    isDestroyAnimatingRef.current = true;
    const t = CONTENT[lang];

    window.setTimeout(() => {
      handleClose();

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const rootContainer = document.getElementById('resumeAppRoot');
      const realElements = rootContainer
        ? (Array.from(rootContainer.children).filter(
            (el) => el.id !== 'cliModalOverlay' && el.id !== 'cliMinimizedDock'
          ) as HTMLElement[])
        : [];
      const prevVisibility = realElements.map((el) => el.style.visibility);

      const overlay = document.createElement('div');
      overlay.className = 'destroy-illusion-overlay';
      overlay.setAttribute('aria-hidden', 'true');

      const stage = document.createElement('div');
      stage.className = 'destroy-clone-stage';

      const bgClone = document.querySelector('.bg-canvas-layer');
      if (bgClone) {
        const clonedBg = bgClone.cloneNode(true) as HTMLElement;
        clonedBg.removeAttribute('id');
        const origCanvas = bgClone.querySelector('canvas');
        const clonedCanvas = clonedBg.querySelector('canvas');
        if (origCanvas && clonedCanvas) {
          clonedCanvas.removeAttribute('id');
          clonedCanvas.width = origCanvas.width;
          clonedCanvas.height = origCanvas.height;
          const cCtx = clonedCanvas.getContext('2d');
          if (cCtx) cCtx.drawImage(origCanvas, 0, 0);
        }
        stage.appendChild(clonedBg);
      }

      const vignetteClone = document.querySelector('.bg-vignette');
      if (vignetteClone) {
        const clonedVig = vignetteClone.cloneNode(true) as HTMLElement;
        clonedVig.removeAttribute('id');
        stage.appendChild(clonedVig);
      }

      const headerEl = document.querySelector('.site-header');
      if (headerEl) {
        const clonedHeader = headerEl.cloneNode(true) as HTMLElement;
        clonedHeader.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        stage.appendChild(clonedHeader);
      }

      const mainEl = document.querySelector('.main-stage');
      if (mainEl) {
        const clonedMain = mainEl.cloneNode(true) as HTMLElement;
        clonedMain.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        clonedMain.style.marginTop = `-${scrollY}px`;
        stage.appendChild(clonedMain);
      }

      const dockEl = document.querySelector('.trig-dock');
      if (dockEl) {
        const clonedDock = dockEl.cloneNode(true) as HTMLElement;
        clonedDock.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        stage.appendChild(clonedDock);
      }

      const statusMsg = document.createElement('div');
      statusMsg.className = 'destroy-status-msg';
      statusMsg.textContent = t.cliRmRfJoke;

      overlay.appendChild(stage);
      overlay.appendChild(statusMsg);
      document.body.appendChild(overlay);

      realElements.forEach((el) => {
        el.style.visibility = 'hidden';
      });

      const textEntries: { node: Text; fullText: string }[] = [];
      const walker = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT, null);
      let currentNode = walker.nextNode();
      while (currentNode) {
        if (currentNode.nodeValue && currentNode.nodeValue.trim().length > 0) {
          textEntries.push({
            node: currentNode as Text,
            fullText: currentNode.nodeValue,
          });
        }
        currentNode = walker.nextNode();
      }

      const boxElements = (
        Array.from(
          stage.querySelectorAll(
            'svg, canvas, button, a, article, .glass-panel, .timeline-card, .sub-block, .action-card, .hero-eyebrow, .tech-pill, .skill-chip, .resume-pill, .brand-badge-icon, .header-nav, .lang-toggle, .trig-dock, .site-header, .bg-vignette, .bg-canvas-layer'
          )
        ) as HTMLElement[]
      ).reverse();

      const totalChars = textEntries.reduce((acc, item) => acc + item.fullText.length, 0);
      const destroyDuration = 3000;
      const whitePauseDuration = 1500;
      const jokeDuration = 1000;
      const rebuildDuration = 2500;

      const renderTextProgress = (fractionRemoved: number) => {
        const targetRemoved = Math.floor(totalChars * fractionRemoved);
        let remainingToRemove = targetRemoved;

        for (let i = textEntries.length - 1; i >= 0; i--) {
          const entry = textEntries[i];
          const len = entry.fullText.length;
          if (remainingToRemove <= 0) {
            entry.node.nodeValue = entry.fullText;
          } else if (remainingToRemove >= len) {
            entry.node.nodeValue = '';
            remainingToRemove -= len;
          } else {
            entry.node.nodeValue = entry.fullText.slice(0, len - remainingToRemove);
            remainingToRemove = 0;
          }
        }
      };

      const renderBoxProgress = (fractionHidden: number) => {
        const hideCount = Math.floor(boxElements.length * fractionHidden);
        for (let i = 0; i < boxElements.length; i++) {
          const el = boxElements[i];
          if (i < hideCount) {
            el.style.opacity = '0';
            el.style.borderColor = 'transparent';
            el.style.boxShadow = 'none';
          } else {
            el.style.opacity = '';
            el.style.borderColor = '';
            el.style.boxShadow = '';
          }
        }
      };

      const phase1Start = performance.now();
      const stepDestroy = (now: number) => {
        const elapsed = now - phase1Start;
        const p = Math.min(1, elapsed / destroyDuration);
        renderTextProgress(p);
        const boxP = Math.max(0, Math.min(1, (p - 0.12) / 0.88));
        renderBoxProgress(boxP);

        if (p > 0.72) {
          overlay.classList.add('whiteout');
        }

        if (p < 1) {
          requestAnimationFrame(stepDestroy);
        } else {
          renderTextProgress(1);
          renderBoxProgress(1);
          overlay.classList.add('whiteout');

          window.setTimeout(() => {
            statusMsg.classList.add('visible');

            window.setTimeout(() => {
              statusMsg.classList.remove('visible');
              overlay.classList.remove('whiteout');

              const phase3Start = performance.now();
              const stepRebuild = (nowRebuild: number) => {
                const rElapsed = nowRebuild - phase3Start;
                const rp = Math.min(1, rElapsed / rebuildDuration);
                const boxRestore = Math.max(0, 1 - Math.min(1, rp / 0.75));
                renderBoxProgress(boxRestore);
                renderTextProgress(1 - rp);

                if (rp < 1) {
                  requestAnimationFrame(stepRebuild);
                } else {
                  renderBoxProgress(0);
                  renderTextProgress(0);

                  realElements.forEach((el, idx) => {
                    el.style.visibility = prevVisibility[idx] || '';
                  });
                  document.body.style.overflow = prevBodyOverflow;
                  document.documentElement.style.overflow = prevHtmlOverflow;
                  overlay.remove();
                  isDestroyAnimatingRef.current = false;

                  onOpen();
                  appendCliBlock(null, CONTENT[lang].cliRmRfRestored, undefined, 'rm-rf-restored');
                }
              };
              requestAnimationFrame(stepRebuild);
            }, jokeDuration);
          }, whitePauseDuration);
        }
      };

      requestAnimationFrame(stepDestroy);
    }, 1000);
  }, [appendCliBlock, handleClose, lang, onOpen]);

  const executeCliCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    const normalized = trimmed.toLowerCase();
    const t = CONTENT[lang];

    if (pythonMode) {
      if (!trimmed) {
        appendCliBlock('', '', '>>>');
        return;
      }
      setCmdHistory((prev) => {
        const next = [...prev, trimmed];
        setHistoryCursor(next.length);
        return next;
      });
      const pyOut = evaluateMiniPython(trimmed, lang, () => setPythonMode(false));
      appendCliBlock(trimmed, pyOut, '>>>');
      return;
    }

    if (!trimmed) {
      appendCliBlock('', '');
      return;
    }

    setCmdHistory((prev) => {
      const next = [...prev, trimmed];
      setHistoryCursor(next.length);
      return next;
    });

    if (normalized === 'clear') {
      setCliEntries([]);
      return;
    }

    if (normalized === 'exit' || normalized === 'quit') {
      appendCliBlock(trimmed, '');
      handleClose();
      return;
    }

    if (normalized === 'goto' || normalized.startsWith('goto ')) {
      const arg = normalized.replace(/^goto\s*/, '').trim();
      const targetSection = SECTION_ALIASES[arg];
      if (!targetSection) {
        appendCliBlock(trimmed, t.cliGotoUsage, undefined, 'goto-usage');
        return;
      }
      appendCliBlock(trimmed, t.cliGotoSuccess(targetSection), undefined, 'goto-success', targetSection);
      window.setTimeout(() => {
        handleClose();
        onNavigateSection(targetSection);
      }, 260);
      return;
    }

    let response = '';
    let dynamicKey: string | undefined;
    let dynamicArg: string | undefined;
    switch (normalized) {
      case 'help':
        response = t.cliHelp;
        dynamicKey = 'help';
        break;
      case 'whoami':
        response = t.cliWhoami;
        dynamicKey = 'whoami';
        break;
      case 'experience':
        response = t.cliExperience;
        dynamicKey = 'experience';
        break;
      case 'stack':
        response = t.cliStack;
        dynamicKey = 'stack';
        break;
      case 'education':
        response = t.cliEducation;
        dynamicKey = 'education';
        break;
      case 'architectures':
      case 'arquiteturas':
      case 'infra':
      case 'infrastructures':
      case 'automations':
        response = t.cliArchitectures;
        dynamicKey = 'architectures';
        break;
      case 'utilitytools':
      case 'utility-tools':
      case 'utility tools':
      case 'ferramentas':
      case 'microprojects':
      case 'projects':
      case 'vibecoding':
      case 'vibe-coding':
        response = t.cliMicroProjects;
        dynamicKey = 'utilitytools';
        break;
      case 'woodworking3d':
      case 'marcenaria3d':
      case 'marcenaria':
        response = t.cliWoodworking3d;
        dynamicKey = 'woodworking3d';
        break;
      case 'docs':
      case 'techdocs':
      case 'documentos':
        response = t.cliTechDocs;
        dynamicKey = 'docs';
        break;
      case 'packettracer':
      case 'packet-tracer':
      case 'topologies':
      case 'topologias':
        response = t.cliPacketTracer;
        dynamicKey = 'packettracer';
        break;
      case 'gamedev':
      case 'game-dev':
      case 'game dev':
      case 'playground':
        response = t.cliPlayground;
        dynamicKey = 'gamedev';
        break;
      case 'topography':
      case 'topo3d':
      case 'topografia':
        response = t.cliTopography;
        dynamicKey = 'topography';
        break;
      case 'contact':
        response = t.cliContact;
        dynamicKey = 'contact';
        break;
      case 'sudo hire-me':
        response = t.cliSudoHire;
        dynamicKey = 'sudo-hire';
        break;
      case 'coffee':
        response = t.cliCoffee;
        dynamicKey = 'coffee';
        break;
      case 'matrix': {
        const nextMatrix = !matrixMode;
        setMatrixMode(nextMatrix);
        response = nextMatrix ? t.cliMatrixOn : t.cliMatrixOff;
        dynamicKey = nextMatrix ? 'matrix-on' : 'matrix-off';
        break;
      }
      case 'python':
      case 'python3':
        setPythonMode(true);
        response = t.cliPythonBanner;
        dynamicKey = 'python-banner';
        break;
      case 'sudo rm -rf /':
      case 'rm -rf /':
      case 'sudo rm -rf /*':
      case 'destroy':
        appendCliBlock(trimmed, t.cliRmRfAlert, undefined, 'rm-rf-alert');
        runDestroyIllusion();
        return;
      default:
        response = t.cliNotFound(escapeHtml(trimmed));
        dynamicKey = 'not-found';
        dynamicArg = trimmed;
        break;
    }

    appendCliBlock(trimmed, response, undefined, dynamicKey, dynamicArg);
  };

  const handleCliKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = cliInputVal;
      setCliInputVal('');
      executeCliCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyCursor > 0) {
        const nextCursor = historyCursor - 1;
        setHistoryCursor(nextCursor);
        setCliInputVal(cmdHistory[nextCursor]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor < cmdHistory.length - 1) {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setCliInputVal(cmdHistory[nextCursor]);
      } else {
        setHistoryCursor(cmdHistory.length);
        setCliInputVal('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = cliInputVal.trim().toLowerCase();
      if (!current) return;

      const matches = AVAILABLE_COMMANDS.filter((cmd) => cmd.startsWith(current));
      if (matches.length === 1) {
        setCliInputVal(matches[0]);
      } else if (matches.length > 1) {
        appendCliBlock(
          cliInputVal,
          `<span class="c-muted">${matches.map((m) => `<span class="c-cos">${m}</span>`).join(' &nbsp; ')}</span>`
        );
      }
    }
  };

  const t = CONTENT[lang];

  return (
    <>
      <div
        className={`cli-overlay ${cliOpen ? 'open' : ''} ${
          cliMaximized ? 'fullscreen-overlay' : ''
        }`}
        id="cliModalOverlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cliWindowTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        <div
          className={`cli-window ${cliMaximized ? 'maximized' : ''} ${
            matrixMode ? 'matrix-mode' : ''
          }`}
        >
          <div
            className="cli-titlebar"
            onDoubleClick={(e) => {
              if (!(e.target as HTMLElement).closest('.cli-dot')) toggleCliMaximize();
            }}
          >
            <div className="cli-traffic-lights">
              <button
                type="button"
                className="cli-dot close"
                title="Close (ESC)"
                aria-label="Close terminal"
                onClick={handleClose}
              >
                ×
              </button>
              <button
                type="button"
                className="cli-dot minimize"
                title="Minimize"
                aria-label="Minimize terminal"
                onClick={onMinimize}
              >
                −
              </button>
              <button
                type="button"
                className="cli-dot maximize"
                title="Maximize / Restore"
                aria-label="Maximize or restore terminal"
                onClick={toggleCliMaximize}
              >
                {cliMaximized ? '❐' : '+'}
              </button>
            </div>
            <div className="cli-title-text" id="cliWindowTitle">
              binotto@resume: ~ (zsh)
            </div>
            <span className="cli-esc-hint">ESC</span>
          </div>

          <div
            className="cli-body"
            ref={cliBodyRef}
            onClick={(e) => {
              if ((e.target as HTMLElement).tagName !== 'A') {
                cliInputRef.current?.focus();
              }
            }}
          >
            <div>
              {cliEntries.map((entry) => (
                <div key={entry.id} className="cli-entry">
                  {entry.commandText !== null && (
                    <div className="cli-cmd-echo">
                      <span className="cli-prompt-user">{entry.promptText}</span>
                      <span>{entry.commandText}</span>
                    </div>
                  )}
                  {entry.responseHtml && (
                    <div
                      className="cli-output"
                      dangerouslySetInnerHTML={{ __html: resolveDynamicEntryHtml(entry, t) }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="cli-input-row">
              <span
                className="cli-prompt-user"
                style={{
                  color: pythonMode ? 'var(--accent-gold)' : 'var(--accent-cos)',
                }}
              >
                {pythonMode ? '>>>' : 'guest@binotto:~$'}
              </span>
              <input
                ref={cliInputRef}
                type="text"
                className="cli-input"
                value={cliInputVal}
                onChange={(e) => setCliInputVal(e.target.value)}
                onKeyDown={handleCliKeyDown}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-label="Terminal command input"
              />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`cli-minimized-dock ${cliMinimized ? 'visible' : ''}`}
        id="cliMinimizedDock"
        aria-label="Restore minimized terminal"
        onClick={onOpen}
      >
        <span className="cli-dock-pulse" aria-hidden="true" />
        <span className="cli-dock-prompt">&gt;_</span>
        <span>{t.btnCliText}</span>
      </button>
    </>
  );
};
