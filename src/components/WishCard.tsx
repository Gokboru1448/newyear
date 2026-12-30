import React from 'react';
import { Eye, HeartHandshake, Quote, RefreshCw, Share2, Sparkles } from 'lucide-react';
import type { Language, NewYearQuote } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import type { IncomingShareData } from '../utils/shareUrl.js';
import { TiltCard3D } from './TiltCard3D.js';

interface WishCardProps {
  lang: Language;
  t: TranslationBundle;
  visitorName: string;
  quote: NewYearQuote;
  incomingShare: IncomingShareData | null;
  quotePulseKey: number;
  onNextQuote: () => void;
  onBurst: () => void;
  onOpenShare: () => void;
}

export const WishCard: React.FC<WishCardProps> = ({
  lang,
  t,
  visitorName,
  quote,
  incomingShare,
  quotePulseKey,
  onNextQuote,
  onBurst,
  onOpenShare,
}) => {
  return (
    <TiltCard3D className="wish-card glass-panel glass-interactive" maxTiltDeg={6}>
      <div className="wish-card-header">
        <span className="pill-badge">
          <Quote size={13} />
          <span>{quote.category[lang]}</span>
        </span>
        <span className="wish-section-label">{t.quoteSectionLabel}</span>
      </div>

      <blockquote
        key={`${quote.id}-${lang}-${quotePulseKey}`}
        className={`wish-quote-text animate-quote-in ${
          lang === 'ur' ? 'font-urdu-display' : 'font-serif-editorial'
        }`}
      >
        “{quote.quote[lang]}”
      </blockquote>

      <div className="wish-recipient-pill">
        <Sparkles size={14} />
        <span className={lang === 'ur' ? 'font-urdu-ui' : ''}>
          {lang === 'ur'
            ? `${visitorName} کے لیے سال 2027 کی نیک دعائیں`
            : `Dedicated to ${visitorName} for an unforgettable 2027`}
        </span>
      </div>

      {incomingShare?.customMessage && (
        <div className="personal-note-box">
          <span className="personal-note-label">{t.personalNoteLabel}:</span>
          <p className={`personal-note-text ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
            {incomingShare.customMessage}
          </p>
        </div>
      )}

      {incomingShare && (
        <div className="shared-attribution-plaque" role="region" aria-label={t.sharedByLabel}>
          <div className="shared-attribution-glow" aria-hidden="true" />
          <div className="shared-attribution-main">
            <span className="shared-heart-icon" aria-hidden="true">
              <HeartHandshake size={20} />
            </span>
            <div className="shared-attribution-copy">
              <div className="shared-row">
                <span className="shared-kicker">{t.sharedByLabel}:</span>
                <strong className="shared-sender-name">{incomingShare.senderName}</strong>
              </div>
              <div className="shared-row shared-row-sub">
                <span className="shared-kicker">{t.bestWishesByLabel}:</span>
                <span className="shared-sender-badge">{incomingShare.senderName}</span>
              </div>
            </div>
          </div>

          {typeof incomingShare.views === 'number' && incomingShare.views > 0 && (
            <span className="shared-views-pill">
              <Eye size={13} />
              <span>
                {incomingShare.views} {t.viewsLabel}
              </span>
            </span>
          )}
        </div>
      )}

      <div className="wish-actions">
        <button type="button" className="btn-glass btn-icon-label" onClick={onNextQuote}>
          <RefreshCw size={16} />
          <span>{t.newQuoteBtn}</span>
        </button>

        <button type="button" className="btn-glass btn-icon-label" onClick={onBurst}>
          <Sparkles size={16} />
          <span>{t.celebrateBtn}</span>
        </button>

        <button type="button" className="btn-gold btn-icon-label" onClick={onOpenShare}>
          <Share2 size={16} />
          <span>{incomingShare ? t.sendYourOwnBtn : t.shareBtn}</span>
        </button>
      </div>
    </TiltCard3D>
  );
};
