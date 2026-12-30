import React from 'react';
import { Languages, Share2, Sparkles, UserPen, Volume2, VolumeX } from 'lucide-react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';

interface HeaderBarProps {
  lang: Language;
  t: TranslationBundle;
  unlocked: boolean;
  soundEnabled: boolean;
  onToggleLanguage: () => void;
  onToggleSound: () => void;
  onLaunchFireworks: () => void;
  onOpenShare: () => void;
  onResetName: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  lang,
  t,
  unlocked,
  soundEnabled,
  onToggleLanguage,
  onToggleSound,
  onLaunchFireworks,
  onOpenShare,
  onResetName,
}) => {
  return (
    <header className="header-bar glass-interactive">
      <div className="brand-cluster">
        <span className="brand-orb" aria-hidden="true">
          <Sparkles size={16} />
        </span>
        <div className="brand-text">
          <span className="brand-year">2027</span>
          <span className="brand-tag">{t.brandTag}</span>
        </div>
      </div>

      <nav className="header-actions" aria-label="Primary actions">
        <button
          type="button"
          className="btn-glass btn-compact-mobile"
          onClick={onToggleSound}
          title={soundEnabled ? t.soundOn : t.soundOff}
          aria-label={soundEnabled ? t.soundOn : t.soundOff}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span className="label-desktop-only">{soundEnabled ? t.soundOn : t.soundOff}</span>
        </button>

        <button
          type="button"
          className="btn-glass btn-lang"
          onClick={onToggleLanguage}
          aria-label={`Switch language to ${lang === 'en' ? 'Urdu' : 'English'}`}
        >
          <Languages size={16} />
          <span className={lang === 'en' ? 'font-urdu-ui' : ''}>{t.switchLangLabel}</span>
        </button>

        {unlocked && (
          <>
            <button
              type="button"
              className="btn-glass btn-compact-mobile"
              onClick={onLaunchFireworks}
              title={t.fireworksBtn}
              aria-label={t.fireworksBtn}
            >
              <Sparkles size={16} />
              <span className="label-tablet-up">{t.fireworksBtn}</span>
            </button>

            <button
              type="button"
              className="btn-glass btn-compact-mobile"
              onClick={onResetName}
              title={t.changeName}
              aria-label={t.changeName}
            >
              <UserPen size={16} />
              <span className="label-desktop-only">{t.changeName}</span>
            </button>

            <button type="button" className="btn-gold btn-icon-label" onClick={onOpenShare}>
              <Share2 size={16} />
              <span>{t.shareBtn}</span>
            </button>
          </>
        )}
      </nav>
    </header>
  );
};
