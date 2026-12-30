import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Gift,
  HeartHandshake,
  Image as ImageIcon,
  MessageCircle,
  Palette,
  PenLine,
  Plus,
  Quote,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { analyzeCustomCategory } from '../../shared/categoryQuotes.js';
import {
  CARD_IMAGES,
  CARD_THEMES,
  QUOTE_CATEGORIES,
  getCategoryMeta,
  getQuoteById,
  getQuotesByCategory,
} from '../../shared/quotes.js';
import type { CardImageId, CardThemeId, Language, QuoteCategoryId } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { createShareLink } from '../utils/shareUrl.js';
import { CardArtwork } from './CardArtwork.js';

interface ShareWishModalProps {
  isOpen: boolean;
  lang: Language;
  t: TranslationBundle;
  defaultSenderName: string;
  activeQuoteId: number;
  onClose: () => void;
  onShareGenerated: () => void;
  onPreviewAsRecipient: (shareUrl: string) => void;
}

type QuoteMode = 'suggested' | 'custom';
type BackdropMode = 'color' | 'image';

const CUSTOM_CATS_STORAGE_KEY = 'ny2027_custom_cats';

function loadSavedCustomCategories(): string[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_CATS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .slice(0, 8);
    }
  } catch {
    // Ignore storage error
  }
  return [];
}

function saveCustomCategories(cats: string[]): void {
  try {
    window.localStorage.setItem(CUSTOM_CATS_STORAGE_KEY, JSON.stringify(cats.slice(0, 8)));
  } catch {
    // Ignore storage error
  }
}

export const ShareWishModal: React.FC<ShareWishModalProps> = ({
  isOpen,
  lang,
  t,
  defaultSenderName,
  activeQuoteId,
  onClose,
  onShareGenerated,
  onPreviewAsRecipient,
}) => {
  const initialQuote = useMemo(() => getQuoteById(activeQuoteId), [activeQuoteId]);

  const [senderName, setSenderName] = useState(defaultSenderName);
  const [categoryId, setCategoryId] = useState<QuoteCategoryId>(initialQuote.categoryId);
  const [savedCustomCategories, setSavedCustomCategories] = useState<string[]>(() =>
    loadSavedCustomCategories(),
  );
  const [activeCustomCategory, setActiveCustomCategory] = useState<string | null>(null);
  const [addingCustomCategory, setAddingCustomCategory] = useState(false);
  const [customCatDraft, setCustomCatDraft] = useState('');
  const [customQuoteIdx, setCustomQuoteIdx] = useState(0);

  const [quoteMode, setQuoteMode] = useState<QuoteMode>('suggested');
  const [quoteId, setQuoteId] = useState(activeQuoteId);
  const [customQuote, setCustomQuote] = useState('');
  const [backdropMode, setBackdropMode] = useState<BackdropMode>('image');
  const [cardTheme, setCardTheme] = useState<CardThemeId>('royal-gold');
  const [cardImage, setCardImage] = useState<CardImageId>('midnight-fireworks');
  const [customMessage, setCustomMessage] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const customCatInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const q = getQuoteById(activeQuoteId);
      setSenderName(defaultSenderName);
      setCategoryId(q.categoryId);
      setActiveCustomCategory(null);
      setAddingCustomCategory(false);
      setCustomCatDraft('');
      setCustomQuoteIdx(0);
      setQuoteMode('suggested');
      setQuoteId(q.id);
      setCustomQuote('');
      setBackdropMode('image');
      setCardTheme('royal-gold');
      setCardImage('midnight-fireworks');
      setCustomMessage('');
      setGeneratedUrl('');
      setCopied(false);
      setError('');
    }
  }, [isOpen, defaultSenderName, activeQuoteId]);

  useEffect(() => {
    if (addingCustomCategory) {
      window.setTimeout(() => customCatInputRef.current?.focus(), 40);
    }
  }, [addingCustomCategory]);

  useEffect(() => {
    if (!isOpen) return;

    // Lock background landing page scroll without horizontal layout shift
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (addingCustomCategory) {
          setAddingCustomCategory(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [isOpen, addingCustomCategory, onClose]);

  const presetQuotes = useMemo(() => getQuotesByCategory(categoryId), [categoryId]);
  const analyzedCustom = useMemo(
    () => (activeCustomCategory ? analyzeCustomCategory(activeCustomCategory) : null),
    [activeCustomCategory],
  );
  const selectedSuggestedQuote = useMemo(() => getQuoteById(quoteId), [quoteId]);

  if (!isOpen) return null;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const activeCategoryDisplay = activeCustomCategory
    ? activeCustomCategory
    : getCategoryMeta(categoryId).label[lang];

  const activeSuggestedCount = analyzedCustom
    ? analyzedCustom.quotes.length
    : presetQuotes.length;

  const currentSuggestedText = analyzedCustom
    ? (analyzedCustom.quotes[customQuoteIdx] ?? analyzedCustom.quotes[0])[lang]
    : selectedSuggestedQuote.quote[lang];

  const previewQuoteText =
    quoteMode === 'custom'
      ? customQuote.trim() || currentSuggestedText
      : currentSuggestedText;

  const commitCustomCategory = (rawText = customCatDraft): string | null => {
    const cleaned = rawText.replace(/\s+/g, ' ').trim().slice(0, 32);
    if (!cleaned) {
      setError(t.shareCustomCategoryEmptyError);
      customCatInputRef.current?.focus();
      return null;
    }

    const existing = savedCustomCategories.find(
      (c) => c.toLowerCase() === cleaned.toLowerCase(),
    );
    const finalName = existing ?? cleaned;
    if (!existing) {
      const nextList = [...savedCustomCategories, finalName].slice(-8);
      setSavedCustomCategories(nextList);
      saveCustomCategories(nextList);
    }

    setActiveCustomCategory(finalName);
    setCustomQuoteIdx(0);
    setAddingCustomCategory(false);
    setCustomCatDraft('');
    setGeneratedUrl('');
    setError('');
    return finalName;
  };

  const handleRemoveCustomCategory = (catName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextList = savedCustomCategories.filter((c) => c !== catName);
    setSavedCustomCategories(nextList);
    saveCustomCategories(nextList);
    if (activeCustomCategory === catName) {
      setActiveCustomCategory(null);
      setCategoryId('general');
      setQuoteId(getQuotesByCategory('general')[0].id);
    }
    setGeneratedUrl('');
  };

  const handleSelectPresetCategory = (nextCat: QuoteCategoryId) => {
    setActiveCustomCategory(null);
    setAddingCustomCategory(false);
    setCategoryId(nextCat);
    const matches = getQuotesByCategory(nextCat);
    if (matches.length > 0 && !matches.some((item) => item.id === quoteId)) {
      setQuoteId(matches[0].id);
    }
    setGeneratedUrl('');
    if (error) setError('');
  };

  const handleSelectCustomPill = (catName: string) => {
    setActiveCustomCategory(catName);
    setAddingCustomCategory(false);
    setCustomQuoteIdx(0);
    setGeneratedUrl('');
    if (error) setError('');
  };

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedSender = senderName.replace(/\s+/g, ' ').trim();
    if (!cleanedSender) {
      setError(t.gateErrorEmpty);
      return;
    }

    let resolvedCustomCat = activeCustomCategory;
    if (addingCustomCategory && customCatDraft.trim()) {
      resolvedCustomCat = commitCustomCategory(customCatDraft);
      if (!resolvedCustomCat) return;
    } else if (addingCustomCategory && !customCatDraft.trim() && !activeCustomCategory) {
      setError(t.shareCustomCategoryEmptyError);
      return;
    }

    const cleanedCustomQuote = customQuote.replace(/\s+/g, ' ').trim();
    if (quoteMode === 'custom' && !cleanedCustomQuote) {
      setError(t.shareCustomQuoteEmptyError);
      return;
    }

    setError('');
    setGenerating(true);
    try {
      const { url } = await createShareLink({
        senderName: cleanedSender.slice(0, 50),
        quoteId,
        categoryId: resolvedCustomCat ? 'general' : categoryId,
        customCategory: resolvedCustomCat ?? undefined,
        customCategoryQuoteIndex:
          resolvedCustomCat && quoteMode === 'suggested' ? customQuoteIdx : undefined,
        customQuote: quoteMode === 'custom' ? cleanedCustomQuote.slice(0, 360) : undefined,
        customMessage: customMessage.trim() || undefined,
        cardTheme,
        cardImage: backdropMode === 'image' ? cardImage : undefined,
        language: lang,
      });
      setGeneratedUrl(url);
      onShareGenerated();
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = generatedUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleWhatsAppShare = () => {
    if (!generatedUrl) return;
    const text =
      lang === 'ur'
        ? `✨ ${senderName.trim()} کی طرف سے آپ کے لیے نئے سال 2027 کا خاص گریٹنگ کارڈ! اپنا نام درج کر کے کارڈ کھولیں:\n${generatedUrl}`
        : lang === 'roman'
          ? `✨ ${senderName.trim()} ki taraf se aap ke liye Naye Saal 2027 ka khaas greeting card! Apna naam likh kar card kholein:\n${generatedUrl}`
          : `✨ ${senderName.trim()} designed a special 3D Happy New Year 2027 Greeting Card for you! Enter your name to open it:\n${generatedUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!generatedUrl || !canNativeShare) return;
    try {
      await navigator.share({
        title: 'Happy New Year 2027 Greeting Card ✨',
        text:
          lang === 'ur'
            ? `${senderName.trim()} نے آپ کو نئے سال 2027 کا گریٹنگ کارڈ بھیجا ہے!`
            : lang === 'roman'
              ? `${senderName.trim()} ne aap ko Naye Saal 2027 ka greeting card bheja hai!`
              : `${senderName.trim()} sent you a Happy New Year 2027 Greeting Card!`,
        url: generatedUrl,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="share-modal glass-panel glass-interactive">
        <div className="share-modal-header">
          <div>
            <span className="pill-badge">
              <Gift size={13} />
              <span>{t.brandTag}</span>
            </span>
            <h2
              id="share-modal-title"
              className={`share-modal-title ${lang === 'ur' ? 'font-urdu-display' : 'font-display'}`}
            >
              {t.shareModalTitle}
            </h2>
          </div>

          <button
            type="button"
            className="btn-glass btn-icon-only"
            onClick={onClose}
            aria-label={t.shareCloseBtn}
          >
            <X size={18} />
          </button>
        </div>

        <p className={`share-modal-subtitle ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.shareModalSubtitle}
        </p>

        <form className="share-form" onSubmit={handleGenerate}>
          <div className="form-group">
            <label htmlFor="share-sender-input" className="field-label">
              {t.shareSenderLabel}
            </label>
            <input
              id="share-sender-input"
              type="text"
              maxLength={50}
              value={senderName}
              onChange={(e) => {
                setSenderName(e.target.value);
                setGeneratedUrl('');
                if (error) setError('');
              }}
              placeholder={t.shareSenderPlaceholder}
              className={`luxury-input luxury-input-compact ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
            />
          </div>

          <div className="form-group">
            <span className="field-label">{t.shareCategoryLabel}</span>
            <div className="category-pills" role="group" aria-label={t.shareCategoryLabel}>
              {QUOTE_CATEGORIES.map((cat) => {
                const active = !activeCustomCategory && cat.id === categoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`category-pill ${active ? 'is-active' : ''} ${
                      lang === 'ur' ? 'font-urdu-ui' : ''
                    }`}
                    aria-pressed={active}
                    onClick={() => handleSelectPresetCategory(cat.id)}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}

              {savedCustomCategories.map((catName) => {
                const active = activeCustomCategory === catName;
                return (
                  <div
                    key={catName}
                    className={`category-pill-chip ${active ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className={`category-pill-chip-btn ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
                      aria-pressed={active}
                      onClick={() => handleSelectCustomPill(catName)}
                    >
                      {catName}
                    </button>
                    <button
                      type="button"
                      className="category-pill-chip-remove"
                      aria-label={`Remove ${catName}`}
                      onClick={(e) => handleRemoveCustomCategory(catName, e)}
                    >
                      <X size={11} />
                    </button>
                  </div>
                );
              })}

              <button
                type="button"
                className={`category-pill category-pill-custom ${
                  addingCustomCategory ? 'is-active' : ''
                } ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
                aria-expanded={addingCustomCategory}
                onClick={() => {
                  setAddingCustomCategory((prev) => !prev);
                  if (error) setError('');
                }}
              >
                <Plus size={13} />
                <span>{t.shareCustomCategoryPill.replace(/^\+\s*/, '')}</span>
              </button>
            </div>

            {addingCustomCategory && (
              <div className="custom-cat-adder">
                <input
                  ref={customCatInputRef}
                  type="text"
                  maxLength={32}
                  value={customCatDraft}
                  onChange={(e) => {
                    setCustomCatDraft(e.target.value);
                    if (error) setError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      commitCustomCategory();
                    }
                  }}
                  placeholder={t.shareCustomCategoryPlaceholder}
                  className={`luxury-input luxury-input-compact ${
                    lang === 'ur' ? 'font-urdu-ui' : ''
                  }`}
                />
                <button
                  type="button"
                  className="btn-gold btn-mini"
                  onClick={() => commitCustomCategory()}
                >
                  <Plus size={14} />
                  <span>{t.shareAddCategoryBtn}</span>
                </button>
              </div>
            )}

            {analyzedCustom && (
              <div className="analyzed-category-tag">
                <Star size={13} />
                <span className={lang === 'ur' ? 'font-urdu-ui' : ''}>
                  {t.shareTailoredForPrefix} <strong>{analyzedCustom.label}</strong>
                </span>
              </div>
            )}
          </div>

          <div className="form-group">
            <div className="quote-mode-header">
              <span className="field-label" style={{ marginBottom: 0 }}>
                {quoteMode === 'suggested'
                  ? `${t.shareQuoteLabel} (${activeSuggestedCount} ${t.shareQuotesCountSuffix})`
                  : t.shareCustomQuoteLabel}
              </span>
              <div className="quote-mode-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={quoteMode === 'suggested'}
                  className={`mode-tab-btn ${quoteMode === 'suggested' ? 'is-active' : ''}`}
                  onClick={() => {
                    setQuoteMode('suggested');
                    setError('');
                    setGeneratedUrl('');
                  }}
                >
                  <Quote size={13} />
                  <span>{t.shareModeSuggested}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={quoteMode === 'custom'}
                  className={`mode-tab-btn ${quoteMode === 'custom' ? 'is-active' : ''}`}
                  onClick={() => {
                    setQuoteMode('custom');
                    setError('');
                    setGeneratedUrl('');
                  }}
                >
                  <PenLine size={13} />
                  <span>{t.shareModeCustom}</span>
                </button>
              </div>
            </div>

            {quoteMode === 'suggested' ? (
              <div className="quote-cards-stack" role="radiogroup" aria-label={t.shareQuoteLabel}>
                {analyzedCustom
                  ? analyzedCustom.quotes.map((qText, idx) => {
                      const selected = idx === customQuoteIdx;
                      return (
                        <button
                          key={`${analyzedCustom.label}-${idx}`}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          className={`quote-select-card ${selected ? 'is-selected' : ''}`}
                          onClick={() => {
                            setCustomQuoteIdx(idx);
                            setGeneratedUrl('');
                          }}
                        >
                          <span className="quote-card-check" aria-hidden="true">
                            {selected && <Check size={13} />}
                          </span>
                          <span className={`quote-card-copy ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                            “{qText[lang]}”
                          </span>
                        </button>
                      );
                    })
                  : presetQuotes.map((q) => {
                      const selected = q.id === quoteId;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          className={`quote-select-card ${selected ? 'is-selected' : ''}`}
                          onClick={() => {
                            setQuoteId(q.id);
                            setGeneratedUrl('');
                          }}
                        >
                          <span className="quote-card-check" aria-hidden="true">
                            {selected && <Check size={13} />}
                          </span>
                          <span className={`quote-card-copy ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                            “{q.quote[lang]}”
                          </span>
                        </button>
                      );
                    })}
              </div>
            ) : (
              <textarea
                id="share-custom-quote-input"
                rows={3}
                maxLength={360}
                value={customQuote}
                onChange={(e) => {
                  setCustomQuote(e.target.value);
                  setGeneratedUrl('');
                  if (error) setError('');
                }}
                placeholder={t.shareCustomQuotePlaceholder}
                className={`luxury-input luxury-textarea ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
              />
            )}
          </div>

          <div className="form-group">
            <div className="quote-mode-header">
              <span className="field-label field-label-icon" style={{ marginBottom: 0 }}>
                <Palette size={14} />
                <span>{t.shareCardThemeLabel}</span>
              </span>

              <div className="quote-mode-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={backdropMode === 'image'}
                  className={`mode-tab-btn ${backdropMode === 'image' ? 'is-active' : ''}`}
                  onClick={() => {
                    setBackdropMode('image');
                    setGeneratedUrl('');
                  }}
                >
                  <ImageIcon size={13} />
                  <span>{t.shareBackdropModeImages}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={backdropMode === 'color'}
                  className={`mode-tab-btn ${backdropMode === 'color' ? 'is-active' : ''}`}
                  onClick={() => {
                    setBackdropMode('color');
                    setGeneratedUrl('');
                  }}
                >
                  <Palette size={13} />
                  <span>{t.shareBackdropModeColors}</span>
                </button>
              </div>
            </div>

            {backdropMode === 'image' ? (
              <div className="card-image-grid" role="radiogroup" aria-label={t.shareBackdropModeImages}>
                {CARD_IMAGES.map((img) => {
                  const active = img.id === cardImage;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`card-image-tile ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        setCardImage(img.id);
                        setGeneratedUrl('');
                      }}
                    >
                      <img
                        src={img.thumbSrc}
                        alt={img.label[lang]}
                        className="card-image-thumb"
                        loading="eager"
                        decoding="async"
                      />
                      <span className="card-image-overlay" />
                      {active && (
                        <span className="card-image-check" aria-hidden="true">
                          <Check size={12} />
                        </span>
                      )}
                      <span className={`card-image-label ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                        {img.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="card-themes-row" role="radiogroup" aria-label={t.shareBackdropModeColors}>
                {CARD_THEMES.map((theme) => {
                  const active = theme.id === cardTheme;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`card-theme-swatch ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        setCardTheme(theme.id);
                        setGeneratedUrl('');
                      }}
                    >
                      <span
                        className="swatch-dot"
                        style={{
                          background: `linear-gradient(135deg, ${theme.bgGradient[1]}, ${theme.accentHex})`,
                          borderColor: theme.accentHex,
                        }}
                      />
                      <span className={lang === 'ur' ? 'font-urdu-ui' : ''}>
                        {theme.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live Greeting Card Preview */}
          <div className="form-group">
            <span className="field-label">{t.shareLivePreviewLabel}</span>
            <div className="live-card-preview">
              <CardArtwork
                themeId={cardTheme}
                imageId={backdropMode === 'image' ? cardImage : undefined}
                compact
              />
              <div className="live-preview-inner">
                <div className="live-preview-top">
                  <span className="live-preview-badge">{activeCategoryDisplay}</span>
                  <span className="live-preview-year">2027</span>
                </div>
                <p
                  className={`live-preview-quote ${
                    lang === 'ur' ? 'font-urdu-ui' : 'font-serif-editorial'
                  }`}
                >
                  “{previewQuoteText}”
                </p>
                <div className="live-preview-footer">
                  <HeartHandshake size={14} />
                  <span>
                    {t.bestWishesByLabel}:{' '}
                    <strong>{senderName.trim() || '...'}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="share-note-input" className="field-label">
              {t.shareNoteLabel}
            </label>
            <input
              id="share-note-input"
              type="text"
              maxLength={220}
              value={customMessage}
              onChange={(e) => {
                setCustomMessage(e.target.value);
                setGeneratedUrl('');
              }}
              placeholder={t.shareNotePlaceholder}
              className={`luxury-input luxury-input-compact ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
            />
          </div>

          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn-gold btn-full" disabled={generating}>
            <Share2 size={16} />
            <span>{generating ? t.shareGenerating : t.shareGenerateBtn}</span>
          </button>
        </form>

        {generatedUrl && (
          <div className="share-result-box">
            <p className="share-result-title">{t.shareReadyTitle}</p>
            <div className="share-url-row" dir="ltr">
              <input
                type="text"
                readOnly
                value={generatedUrl}
                aria-label="Share URL"
                className="share-url-input"
                onFocus={(e) => e.currentTarget.select()}
              />
              <button type="button" className="btn-gold btn-mini" onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? t.shareCopiedBtn : t.shareCopyBtn}</span>
              </button>
            </div>

            <div className="share-channels">
              <button
                type="button"
                className="btn-glass btn-mini"
                onClick={handleWhatsAppShare}
              >
                <MessageCircle size={15} />
                <span>{t.shareWhatsAppBtn}</span>
              </button>

              {canNativeShare && (
                <button
                  type="button"
                  className="btn-glass btn-mini"
                  onClick={handleNativeShare}
                >
                  <Share2 size={15} />
                  <span>{t.shareNativeBtn}</span>
                </button>
              )}

              <button
                type="button"
                className="btn-glass btn-mini"
                onClick={() => onPreviewAsRecipient(generatedUrl)}
              >
                <ExternalLink size={15} />
                <span>{t.sharePreviewBtn}</span>
              </button>
            </div>
          </div>
        )}

        <p className={`share-storage-note ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.shareCopyrightNote}
        </p>
      </div>
    </div>
  );
};
