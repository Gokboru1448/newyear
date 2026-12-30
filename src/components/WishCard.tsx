import React from 'react';
import { Award, Download, Eye, HeartHandshake, PartyPopper, Quote, RefreshCw, Share2 } from 'lucide-react';
import { analyzeCustomCategory } from '../../shared/categoryQuotes.js';
import { getCategoryMeta } from '../../shared/quotes.js';
import type { CardImageId, CardThemeId, Language, NewYearQuote } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { downloadGreetingCardPng } from '../utils/downloadCard.js';
import type { IncomingShareData } from '../utils/shareUrl.js';
import { CardArtwork } from './CardArtwork.js';
import { TiltCard3D } from './TiltCard3D.js';

interface WishCardProps {
  lang: Language;
  t: TranslationBundle;
  visitorName: string;
  quote: NewYearQuote;
  customQuoteText?: string;
  useCustomCategoryQuote?: boolean;
  cardTheme?: CardThemeId;
  cardImage?: CardImageId;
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
  customQuoteText,
  useCustomCategoryQuote = false,
  cardTheme,
  cardImage,
  incomingShare,
  quotePulseKey,
  onNextQuote,
  onBurst,
  onOpenShare,
}) => {
  const displayCategory = incomingShare?.customCategory
    ? incomingShare.customCategory
    : incomingShare?.categoryId
      ? getCategoryMeta(incomingShare.categoryId).label[lang]
      : quote.category[lang];

  const resolvedCustomCatQuote =
    useCustomCategoryQuote && incomingShare?.customCategory
      ? (
          analyzeCustomCategory(incomingShare.customCategory).quotes[
            incomingShare.customCategoryQuoteIndex ?? 0
          ] ?? analyzeCustomCategory(incomingShare.customCategory).quotes[0]
        )[lang]
      : undefined;

  const activeText = customQuoteText || resolvedCustomCatQuote || quote.quote[lang];
  const activeTheme: CardThemeId = cardTheme ?? incomingShare?.cardTheme ?? 'royal-gold';
  const activeImage: CardImageId | undefined = cardImage ?? incomingShare?.cardImage;

  const handleDownloadCard = () => {
    void downloadGreetingCardPng({
      visitorName,
      senderName: incomingShare?.senderName,
      categoryLabel: displayCategory,
      quoteText: activeText,
      customMessage: incomingShare?.customMessage,
      themeId: activeTheme,
      imageId: activeImage,
      lang,
    });
  };

  return (
    <TiltCard3D className="wish-card glass-panel glass-interactive" maxTiltDeg={5}>
      <CardArtwork themeId={activeTheme} imageId={activeImage} />

      <div className="wish-card-header">
        <span className="pill-badge">
          <Quote size={13} />
          <span>{displayCategory}</span>
        </span>
        <span className="wish-section-label">{t.quoteSectionLabel}</span>
      </div>

      <blockquote
        key={`${quote.id}-${activeText}-${lang}-${quotePulseKey}`}
        className={`wish-quote-text animate-quote-in ${
          lang === 'ur' ? 'font-urdu-display' : 'font-serif-editorial'
        }`}
      >
        “{activeText}”
      </blockquote>

      <div className="wish-recipient-pill">
        <Award size={14} />
        <span className={lang === 'ur' ? 'font-urdu-ui' : ''}>
          {t.dedicatedPrefix} <strong>{visitorName}</strong> {t.dedicatedSuffix}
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
        <button type="button" className="btn-glass" onClick={onNextQuote}>
          <RefreshCw size={16} />
          <span>{t.newQuoteBtn}</span>
        </button>

        <button type="button" className="btn-glass" onClick={onBurst}>
          <PartyPopper size={16} />
          <span>{t.celebrateBtn}</span>
        </button>

        <button type="button" className="btn-glass" onClick={handleDownloadCard}>
          <Download size={16} />
          <span>{t.downloadCardBtn}</span>
        </button>

        <button type="button" className="btn-gold" onClick={onOpenShare}>
          <Share2 size={16} />
          <span>{incomingShare ? t.sendYourOwnBtn : t.shareBtn}</span>
        </button>
      </div>
    </TiltCard3D>
  );
};
