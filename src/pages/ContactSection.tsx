import React from 'react';
import { WhatsAppSvg, YouTubeSvg } from '../components/Icons';
import {
  copyPhoneToClipboard,
  downloadVCard,
  openWhatsApp,
} from '../services/contactActions';
import type { Language, LocaleContent } from '../types/resume';

interface ContactSectionProps {
  active: boolean;
  lang: Language;
  content: LocaleContent;
  showToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  active,
  lang,
  content,
  showToast,
}) => {
  return (
    <section
      id="view-contact"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="contactHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.contactTag}</span>
            <h2 id="contactHeading" className="section-title">
              {content.contactHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.contactSubtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.phoneTitle}</div>
              <div className="action-card-sub">{content.contactCards.phoneSub}</div>
            </div>
            <div className="card-actions-stack">
              <a
                href="https://wa.me/5542999095468"
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn whatsapp"
                onClick={(e) => openWhatsApp(e, lang, showToast)}
              >
                <WhatsAppSvg />
                <span>{content.contactCards.whatsappCta}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="action-btn subtle"
                onClick={() => copyPhoneToClipboard(lang, showToast)}
              >
                <span>{content.contactCards.copyPhoneCta}</span>
              </button>
            </div>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.linkedinTitle}</div>
              <div className="action-card-sub">{content.contactCards.linkedinSub}</div>
            </div>
            <a
              href="https://www.linkedin.com/in/matheus-binotto-b944622ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn"
            >
              <span>{content.contactCards.linkedinCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.githubTitle}</div>
              <div className="action-card-sub">{content.contactCards.githubSub}</div>
            </div>
            <a
              href="https://github.com/Binotto"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn"
            >
              <span>{content.contactCards.githubCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.photoTitle}</div>
              <div className="action-card-sub">{content.contactCards.photoSub}</div>
            </div>
            <a
              href="https://www.instagram.com/shotsbybinotto/"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn magenta"
            >
              <span>{content.contactCards.photoCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.ytTitle}</div>
              <div className="action-card-sub">{content.contactCards.ytSub}</div>
            </div>
            <a
              href="https://www.youtube.com/@binottera"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn youtube"
            >
              <YouTubeSvg />
              <span>{content.contactCards.ytCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="action-card">
            <div>
              <div className="action-card-title">{content.contactCards.vcfTitle}</div>
              <div className="action-card-sub">{content.contactCards.vcfSub}</div>
            </div>
            <button
              type="button"
              className="action-btn green"
              onClick={() => downloadVCard(lang, showToast)}
            >
              <span>{content.contactCards.vcfCta}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
