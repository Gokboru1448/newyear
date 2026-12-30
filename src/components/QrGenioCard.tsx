import React from 'react';
import { Check } from 'lucide-react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { TiltCard3D } from './TiltCard3D.js';

interface QrGenioCardProps {
  lang: Language;
  t: TranslationBundle;
}

const QR_GENIO_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.innovexa.qr_genio&hl=en';

/**
 * Generates a dense, authentic 25x25 QR-style module grid clipped neatly to the heart silhouette,
 * preserving quiet zones around the finder eyes and central heart badge.
 */
function buildDenseHeartQrModules(): ReadonlyArray<[number, number]> {
  const modules: Array<[number, number]> = [];
  const size = 25;

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      // Reserve Top-Left Finder (rows 3..9, cols 3..9)
      if (row >= 3 && row <= 9 && col >= 3 && col <= 9) continue;
      // Reserve Top-Right Finder (rows 3..9, cols 15..21)
      if (row >= 3 && row <= 9 && col >= 15 && col <= 21) continue;
      // Reserve Bottom-Center Alignment Eye (rows 15..19, cols 10..14)
      if (row >= 15 && row <= 19 && col >= 10 && col <= 14) continue;
      // Reserve Center Heart Crest Quiet Zone (rows 9..14, cols 9..15)
      if (row >= 9 && row <= 14 && col >= 9 && col <= 15) continue;

      // Timing tracks between finder eyes for authentic QR structure
      if (row === 6 && col >= 10 && col <= 14) {
        if (col % 2 === 0) modules.push([col, row]);
        continue;
      }

      // Deterministic pseudo-random QR data pattern with ~56% fill density
      const hash = ((row * 73 + col * 139 + row * col * 17) ^ (row * 31)) >>> 0;
      if (hash % 11 < 6) {
        modules.push([col, row]);
      }
    }
  }
  return modules;
}

const HEART_QR_MODULES = buildDenseHeartQrModules();

export const QrGenioCard: React.FC<QrGenioCardProps> = ({ lang, t }) => {
  const modulePitch = 6.9;
  const originX = 24;
  const originY = 18;

  return (
    <TiltCard3D className="explore-card qr-genio-card glass-panel glass-interactive" maxTiltDeg={4}>
      <div className="qr-card-content">
        <h3 className={`qr-card-title ${lang === 'ur' ? 'font-urdu-display' : ''}`}>
          {t.qrCardTitlePrefix}{' '}
          <span className="qr-title-highlight">{t.qrCardTitleHighlight}</span>
        </h3>

        <p className={`qr-card-subtitle ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.qrCardSubtitle}
        </p>

        {/* Authentic Dense Heart-Shaped QR Emblem */}
        <div className="qr-heart-stage" aria-hidden="true">
          <div className="qr-heart-glow" />
          <svg className="qr-heart-svg" viewBox="0 0 220 202">
            <defs>
              <clipPath id="qrHeartClipPro">
                <path d="M110 186 C110 186 18 128 18 65 C18 30 45 10 76 10 C94 10 106 20 110 31 C114 20 126 10 144 10 C175 10 202 30 202 65 C202 128 110 186 110 186 Z" />
              </clipPath>
              <linearGradient id="qrGoldStrokePro" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="50%" stopColor="#f7d774" />
                <stop offset="100%" stopColor="#c99b26" />
              </linearGradient>
            </defs>

            {/* Warm ivory card backing inside heart */}
            <path
              d="M110 186 C110 186 18 128 18 65 C18 30 45 10 76 10 C94 10 106 20 110 31 C114 20 126 10 144 10 C175 10 202 30 202 65 C202 128 110 186 110 186 Z"
              fill="#fff9ec"
            />

            <g clipPath="url(#qrHeartClipPro)">
              {/* Dense QR data modules */}
              {HEART_QR_MODULES.map(([col, row]) => (
                <rect
                  key={`${col}-${row}`}
                  x={originX + col * modulePitch}
                  y={originY + row * modulePitch}
                  width={5.6}
                  height={5.6}
                  rx={1.1}
                  fill="#13193f"
                />
              ))}

              {/* Top-Left Finder Pattern (authentic 7x7 outer/inner) */}
              <rect x={originX + 3 * modulePitch} y={originY + 3 * modulePitch} width={40} height={40} rx="7" fill="#13193f" />
              <rect x={originX + 3 * modulePitch + 5.5} y={originY + 3 * modulePitch + 5.5} width={29} height={29} rx="4.5" fill="#fff9ec" />
              <rect x={originX + 3 * modulePitch + 11} y={originY + 3 * modulePitch + 11} width={18} height={18} rx="3" fill="#cfa028" />

              {/* Top-Right Finder Pattern */}
              <rect x={originX + 15 * modulePitch} y={originY + 3 * modulePitch} width={40} height={40} rx="7" fill="#13193f" />
              <rect x={originX + 15 * modulePitch + 5.5} y={originY + 3 * modulePitch + 5.5} width={29} height={29} rx="4.5" fill="#fff9ec" />
              <rect x={originX + 15 * modulePitch + 11} y={originY + 3 * modulePitch + 11} width={18} height={18} rx="3" fill="#cfa028" />

              {/* Bottom-Center QR Alignment Eye */}
              <rect x={originX + 10.2 * modulePitch} y={originY + 15.2 * modulePitch} width={28} height={28} rx="5" fill="#13193f" />
              <rect x={originX + 10.2 * modulePitch + 4.5} y={originY + 15.2 * modulePitch + 4.5} width={19} height={19} rx="3" fill="#fff9ec" />
              <rect x={originX + 10.2 * modulePitch + 8.5} y={originY + 15.2 * modulePitch + 8.5} width={11} height={11} rx="2" fill="#cfa028" />
            </g>

            {/* Clean quiet-zone island + Gold Heart center crest */}
            <circle cx="110" cy="96" r="17" fill="#fff9ec" />
            <path
              d="M110 109 C110 109 94 98 94 87 C94 80 99 76 104 76 C107.5 76 109.5 78.2 110 80.5 C110.5 78.2 112.5 76 116 76 C121 76 126 80 126 87 C126 98 110 109 110 109 Z"
              fill="url(#qrGoldStrokePro)"
            />

            {/* Precision gold metallic heart border */}
            <path
              d="M110 186 C110 186 18 128 18 65 C18 30 45 10 76 10 C94 10 106 20 110 31 C114 20 126 10 144 10 C175 10 202 30 202 65 C202 128 110 186 110 186 Z"
              fill="none"
              stroke="url(#qrGoldStrokePro)"
              strokeWidth="4.2"
            />
          </svg>
        </div>

        <ul className={`qr-feature-list ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.qrFeature1}</span>
          </li>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.qrFeature2}</span>
          </li>
          <li>
            <Check size={15} className="feature-check-icon" />
            <span>{t.qrFeature3}</span>
          </li>
        </ul>

        <a
          href={QR_GENIO_PLAY_URL}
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
            <span className="qr-play-eyebrow">{t.qrPlayEyebrow}</span>
            <span className="qr-play-title">{t.qrPlayTitle}</span>
          </span>
        </a>

        <p className={`qr-footer-caption ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.qrFooterCaption}
        </p>
      </div>
    </TiltCard3D>
  );
};
