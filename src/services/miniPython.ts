import { CONTENT, escapeHtml } from '../data/content';
import type { Language } from '../types/resume';

export function evaluateMiniPython(
  code: string,
  lang: Language,
  onExitPython: () => void
): string {
  const trimmed = code.trim();
  if (trimmed === 'exit()' || trimmed === 'quit()') {
    onExitPython();
    return CONTENT[lang].cliPythonExit;
  }

  const printMatch = trimmed.match(/^print\s*\(\s*(["'])([\s\S]*)\1\s*\)$/);
  if (printMatch) {
    return escapeHtml(printMatch[2]);
  }

  const printExprMatch = trimmed.match(/^print\s*\(\s*([^"']+)\s*\)$/);
  const exprCandidate = printExprMatch ? printExprMatch[1].trim() : trimmed;

  if (/^[0-9+\-*/().%\s]+$/.test(exprCandidate) && /[0-9]/.test(exprCandidate)) {
    try {
      const sanitized = exprCandidate.replace(/\*\*/g, '^');
      if (sanitized.includes('^')) {
        return `<span class="c-tan">SyntaxError:</span> use standard operators (+, -, *, /, %)`;
      }
      // eslint-disable-next-line no-new-func
      const result = Function(`"use strict"; return (${exprCandidate});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        return `<span class="c-cos">${result}</span>`;
      }
    } catch {
      return `<span class="c-tan">SyntaxError:</span> invalid expression`;
    }
  }

  return `<span class="c-tan">NameError / SyntaxError:</span> supported syntax: math expressions (e.g. <span class="c-cos">2 + 2</span>), <span class="c-cos">print("text")</span>, or <span class="c-cos">exit()</span>.`;
}
