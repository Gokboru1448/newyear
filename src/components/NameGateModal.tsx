import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Gift, Languages, Sparkles } from 'lucide-react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { TiltCard3D } from './TiltCard3D.js';

interface NameGateModalProps {
  lang: Language;
  t: TranslationBundle;
  hasIncomingShare: boolean;
  onToggleLanguage: () => void;
  onSubmitName: (name: string) => void;
}

export const NameGateModal: React.FC<NameGateModalProps> = ({
  lang,
  t,
  hasIncomingShare,
  onToggleLanguage,
  onSubmitName,
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = name.replace(/\s+/g, ' ').trim();
    if (!cleaned) {
      setError(t.gateErrorEmpty);
      setShaking(true);
      window.setTimeout(() => setShaking(false), 450);
      inputRef.current?.focus();
      return;
    }
    setError('');
    onSubmitName(cleaned.slice(0, 50));
  };

  return (
    <div
      className="gate-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
    >
      <TiltCard3D className={`gate-card glass-panel glass-interactive ${shaking ? 'is-shaking' : ''}`} maxTiltDeg={5}>
        <div className="gate-top-row">
          <span className="pill-badge">
            <Sparkles size={14} />
            <span>{t.gateBadge}</span>
          </span>

          <button
            type="button"
            className="btn-glass btn-mini"
            onClick={onToggleLanguage}
          >
            <Languages size={14} />
            <span className={lang === 'en' ? 'font-urdu-ui' : ''}>{t.switchLangLabel}</span>
          </button>
        </div>

        <div className="gate-year-emblem" aria-hidden="true">
          2027
        </div>

        {hasIncomingShare && (
          <div className="gate-teaser-banner">
            <Gift size={18} className="teaser-icon" />
            <span>{t.gateSharedTeaser}</span>
          </div>
        )}

        <h1
          id="gate-title"
          className={`gate-title ${lang === 'ur' ? 'font-urdu-display' : 'font-display'}`}
        >
          {t.gateTitle}
        </h1>

        <p className={`gate-subtitle ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.gateSubtitle}
        </p>

        <form className="gate-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="visitor-name-input" className="field-label">
            {t.gateInputLabel}
          </label>
          <div className="input-glow-wrap">
            <input
              ref={inputRef}
              id="visitor-name-input"
              type="text"
              maxLength={50}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.gateInputPlaceholder}
              className={`luxury-input ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
              autoComplete="given-name"
            />
          </div>

          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn-gold btn-submit-gate">
            <span>{t.gateSubmitBtn}</span>
            {lang === 'ur' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          </button>
        </form>

        <p className="gate-hint">{t.gateHint}</p>
      </TiltCard3D>
    </div>
  );
};
