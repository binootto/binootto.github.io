import type { MouseEvent } from 'react';
import { CONTENT } from '../data/content';
import type { Language } from '../types/resume';

export function openWhatsApp(
  e: MouseEvent<HTMLAnchorElement>,
  lang: Language,
  showToast: (msg: string) => void
) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const targetUrl = isMobile
    ? 'https://wa.me/5542999095468'
    : 'https://web.whatsapp.com/send?phone=5542999095468';

  showToast(CONTENT[lang].toastWhatsapp);
  const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
  if (win) {
    e.preventDefault();
  }
}

export function copyPhoneToClipboard(lang: Language, showToast: (msg: string) => void) {
  const phone = '+55 (42) 99909-5468';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(phone)
      .then(() => showToast(CONTENT[lang].toastPhone + phone))
      .catch(() => fallbackCopy(phone, lang, showToast));
    return;
  }
  fallbackCopy(phone, lang, showToast);
}

function fallbackCopy(phone: string, lang: Language, showToast: (msg: string) => void) {
  const tempInput = document.createElement('input');
  tempInput.value = phone;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast(CONTENT[lang].toastPhone + phone);
  } catch {
    showToast(phone);
  }
  document.body.removeChild(tempInput);
}

export function downloadVCard(lang: Language, showToast: (msg: string) => void) {
  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Binotto;Luiz Matheus;;;',
    'FN:Luiz Matheus Binotto',
    'TITLE:Application Analyst I | Process & Systems Analyst',
    'TEL;TYPE=CELL,VOICE:+5542999095468',
    'ADR;TYPE=HOME,PREF:;;Ponta Grossa;Parana;;Brazil',
    'URL:https://www.linkedin.com/in/matheus-binotto-b944622ba/',
    'X-SOCIALPROFILE;TYPE=github:https://github.com/Binotto',
    'NOTE:Application Analyst I at Medcloud (Dec 2026) & Support Analyst II / Process & Systems Analyst (6 yrs Dimensa/TOTVS, Continental). Dual degree in Systems Analysis & Development and Management Processes (PUCPR); Postgraduate Specialization in Computer Networks (UTFPR).',
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcardLines], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Luiz_Matheus_Binotto.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(CONTENT[lang].toastVcf);
}
