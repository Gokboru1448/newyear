import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  MessageCircle,
  Quote,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { NEW_YEAR_QUOTES, getQuoteById } from '../../shared/quotes.js';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { createShareLink } from '../utils/shareUrl.js';

interface ShareWishModalProps {
  isOpen: boolean;
  lang: Language;
  t: TranslationBundle;
  defaultSenderName: string;
  activeQuoteId: number;
  onClose: () => void;
  onPreviewAsRecipient: (shareUrl: string) => void;
}

export const ShareWishModal: React.FC<ShareWishModalProps> = ({
  isOpen,
  lang,
  t,
  defaultSenderName,
  activeQuoteId,
  onClose,
  onPreviewAsRecipient,
}) => {
  const [senderName, setSenderName] = useState(defaultSenderName);
  const [quoteId, setQuoteId] = useState(activeQuoteId);
  const [quoteMenuOpen, setQuoteMenuOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSenderName(defaultSenderName);
      setQuoteId(activeQuoteId);
      setQuoteMenuOpen(false);
      setGeneratedUrl('');
      setCopied(false);
      setError('');
    }
  }, [isOpen, defaultSenderName, activeQuoteId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (quoteMenuOpen) {
          setQuoteMenuOpen(false);
        } else {
          onClose();
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        quoteMenuOpen &&
        pickerRef.current &&
        e.target instanceof Node &&
        !pickerRef.current.contains(e.target)
      ) {
        setQuoteMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [isOpen, quoteMenuOpen, onClose]);

  const selectedQuote = useMemo(() => getQuoteById(quoteId), [quoteId]);

  if (!isOpen) return null;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedSender = senderName.replace(/\s+/g, ' ').trim();
    if (!cleanedSender) {
      setError(t.gateErrorEmpty);
      return;
    }

    setError('');
    setGenerating(true);
    setQuoteMenuOpen(false);
    try {
      const { url } = await createShareLink({
        senderName: cleanedSender.slice(0, 50),
        quoteId,
        customMessage: customMessage.trim() || undefined,
        language: lang,
      });
      setGeneratedUrl(url);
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
        ? `✨ ${senderName.trim()} کی طرف سے آپ کے لیے نئے سال 2027 کی خاص مبارکباد! اپنا نام درج کر کے کارڈ کھولیں:\n${generatedUrl}`
        : `✨ ${senderName.trim()} sent you a special 3D Happy New Year 2027 wish! Enter your name to unlock it:\n${generatedUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!generatedUrl || !canNativeShare) return;
    try {
      await navigator.share({
        title: 'Happy New Year 2027 ✨',
        text:
          lang === 'ur'
            ? `${senderName.trim()} نے آپ کو نئے سال 2027 کی مبارکباد بھیجی ہے!`
            : `${senderName.trim()} sent you a Happy New Year 2027 greeting!`,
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
              <Sparkles size={13} />
              <span>2027</span>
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
              className={`luxury-input ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
            />
          </div>

          <div className="form-group" ref={pickerRef}>
            <span id="share-quote-label" className="field-label">
              {t.shareQuoteLabel}
            </span>

            <div className={`quote-picker ${quoteMenuOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="quote-picker-trigger"
                aria-haspopup="listbox"
                aria-expanded={quoteMenuOpen}
                aria-labelledby="share-quote-label"
                onClick={() => setQuoteMenuOpen((prev) => !prev)}
              >
                <div className="quote-picker-trigger-top">
                  <span className="quote-picker-cat">
                    <Quote size={12} />
                    <span>{selectedQuote.category[lang]}</span>
                  </span>
                  <ChevronDown
                    size={17}
                    className={`quote-picker-chevron ${quoteMenuOpen ? 'is-rotated' : ''}`}
                  />
                </div>
                <p
                  className={`quote-picker-preview ${
                    lang === 'ur' ? 'font-urdu-ui' : ''
                  }`}
                >
                  “{selectedQuote.quote[lang]}”
                </p>
              </button>

              {quoteMenuOpen && (
                <div
                  className="quote-picker-menu"
                  role="listbox"
                  aria-labelledby="share-quote-label"
                >
                  {NEW_YEAR_QUOTES.map((q) => {
                    const isSelected = q.id === quoteId;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`quote-picker-option ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => {
                          setQuoteId(q.id);
                          setQuoteMenuOpen(false);
                          setGeneratedUrl('');
                        }}
                      >
                        <div className="quote-option-head">
                          <span className="quote-option-cat">{q.category[lang]}</span>
                          {isSelected && (
                            <span className="quote-option-check" aria-hidden="true">
                              <Check size={14} />
                            </span>
                          )}
                        </div>
                        <p
                          className={`quote-option-text ${
                            lang === 'ur' ? 'font-urdu-ui' : ''
                          }`}
                        >
                          “{q.quote[lang]}”
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="share-note-input" className="field-label">
              {t.shareNoteLabel}
            </label>
            <textarea
              id="share-note-input"
              rows={2}
              maxLength={220}
              value={customMessage}
              onChange={(e) => {
                setCustomMessage(e.target.value);
                setGeneratedUrl('');
              }}
              placeholder={t.shareNotePlaceholder}
              className={`luxury-input luxury-textarea ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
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
                className="btn-glass btn-icon-label"
                onClick={handleWhatsAppShare}
              >
                <MessageCircle size={15} />
                <span>{t.shareWhatsAppBtn}</span>
              </button>

              {canNativeShare && (
                <button
                  type="button"
                  className="btn-glass btn-icon-label"
                  onClick={handleNativeShare}
                >
                  <Share2 size={15} />
                  <span>{t.shareNativeBtn}</span>
                </button>
              )}

              <button
                type="button"
                className="btn-glass btn-icon-label"
                onClick={() => onPreviewAsRecipient(generatedUrl)}
              >
                <ExternalLink size={15} />
                <span>{t.sharePreviewBtn}</span>
              </button>
            </div>
          </div>
        )}

        <p className="share-storage-note">{t.shareStorageNote}</p>
      </div>
    </div>
  );
};
