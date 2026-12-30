import React from 'react';
import { Check } from 'lucide-react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { TiltCard3D } from './TiltCard3D.js';

interface SoulVoiceCardProps {
  lang: Language;
  t: TranslationBundle;
}

const SOUL_VOICE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.innovexa.soul_voice';

export const SoulVoiceCard: React.FC<SoulVoiceCardProps> = ({ lang, t }) => {
  return (
    <TiltCard3D className="explore-card soul-voice-card glass-panel glass-interactive" maxTiltDeg={4}>
      <div className="qr-card-content">
        <h3 className={`qr-card-title ${lang === 'ur' ? 'font-urdu-display' : ''}`}>
          {t.soulCardTitlePrefix}{' '}
          <span className="qr-title-highlight">{t.soulCardTitleHighlight}</span>
        </h3>

        <p className={`qr-card-subtitle ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.soulCardSubtitle}
        </p>

        {/* Luxury Quotes & Soul Voice Emblem */}
        <div className="qr-heart-stage" aria-hidden="true">
          <div className="qr-heart-glow" />
          <svg className="qr-heart-svg" viewBox="0 0 220 202">
            <defs>
              <linearGradient id="soulGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="50%" stopColor="#f7d774" />
                <stop offset="100%" stopColor="#c99b26" />
              </linearGradient>
              <linearGradient id="soulCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1b153f" />
                <stop offset="100%" stopColor="#0d112b" />
              </linearGradient>
            </defs>

            {/* Stacked Quote Card Silhouette */}
            <rect
              x="44"
              y="26"
              width="136"
              height="152"
              rx="20"
              transform="rotate(-7 112 102)"
              fill="#13193f"
              stroke="rgba(247, 215, 116, 0.35)"
              strokeWidth="2"
            />
            <rect
              x="40"
              y="24"
              width="140"
              height="154"
              rx="20"
              fill="url(#soulCardBg)"
              stroke="url(#soulGoldGrad)"
              strokeWidth="3.5"
            />

            {/* Delicate corner ornaments */}
            <path
              d="M54 46 L54 38 L62 38 M158 38 L166 38 L166 46 M54 156 L54 164 L62 164 M158 164 L166 164 L166 156"
              fill="none"
              stroke="rgba(247, 215, 116, 0.6)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Large luminous golden quotation mark */}
            <path
              d="M78 78 C78 65 86 57 98 55 L100 62 C93 64 90 69 90 75 L98 75 C101 75 103 77 103 80 L103 93 C103 96 101 98 98 98 L83 98 C80 98 78 96 78 93 Z M115 78 C115 65 123 57 135 55 L137 62 C130 64 127 69 127 75 L135 75 C138 75 140 77 140 80 L140 93 C140 96 138 98 135 98 L120 98 C117 98 115 96 115 93 Z"
              fill="url(#soulGoldGrad)"
            />

            {/* Stylized quote lines & soul voice wave */}
            <rect x="66" y="114" width="88" height="6" rx="3" fill="rgba(255, 248, 230, 0.85)" />
            <rect x="76" y="127" width="68" height="5" rx="2.5" fill="rgba(255, 248, 230, 0.55)" />

            {/* Golden Voice Equalizer Bars */}
            <g fill="url(#soulGoldGrad)">
              <rect x="86" y="144" width="4" height="10" rx="2" opacity="0.65" />
              <rect x="94" y="140" width="4" height="18" rx="2" opacity="0.85" />
              <rect x="102" y="137" width="4" height="24" rx="2" />
              <rect x="110" y="141" width="4" height="16" rx="2" opacity="0.9" />
              <rect x="118" y="138" width="4" height="22" rx="2" />
              <rect x="126" y="143" width="4" height="12" rx="2" opacity="0.7" />
            </g>
          </svg>
        </div>

        <ul className={`qr-feature-list ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.soulFeature1}</span>
          </li>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.soulFeature2}</span>
          </li>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.soulFeature3}</span>
          </li>
        </ul>

        <a
          href={SOUL_VOICE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="qr-play-btn"
          dir="ltr"
        >
          <svg className="qr-play-triangle" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.6 2.3L14.2 12 3.6 21.7c-.4-.3-.6-.8-.6-1.4V3.7c0-.6.2-1.1.6-1.4z" fill="#32BBFF" />
            <path d="M17.5 8.8L14.2 12l3.3 3.2 3.7-2.1c.7-.4.7-1.8 0-2.2l-3.7-2.1z" fill="#FFCE00" />
            <path d="M14.2 12L3.6 21.7c.4.3.9.4 1.5.1l12.4-7-3.3-2.8z" fill="#F14336" />
            <path d="M3.6 2.3L14.2 12l3.3-3.2-12.4-7c-.6-.3-1.1-.2-1.5.5z" fill="#00F076" />
          </svg>
          <span className="qr-play-text">
            <span className="qr-play-eyebrow">{t.soulPlayEyebrow}</span>
            <span className="qr-play-title">{t.qrPlayTitle}</span>
          </span>
        </a>

        <p className={`qr-footer-caption ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.soulFooterCaption}
        </p>
      </div>
    </TiltCard3D>
  );
};
