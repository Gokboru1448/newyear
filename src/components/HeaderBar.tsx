import React, { useEffect, useState } from 'react';
import { Crown, PartyPopper, Share2, UserPen } from 'lucide-react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { LanguageSwitcher } from './LanguageSwitcher.js';

interface HeaderBarProps {
  lang: Language;
  t: TranslationBundle;
  unlocked: boolean;
  onChangeLanguage: (lang: Language) => void;
  onLaunchFireworks: () => void;
  onOpenShare: () => void;
  onResetName: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  lang,
  t,
  unlocked,
  onChangeLanguage,
  onLaunchFireworks,
  onOpenShare,
  onResetName,
  onJumpToSection,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header-bar glass-interactive ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="brand-cluster">
        <span className="brand-orb" aria-hidden="true">
          <Crown size={17} strokeWidth={2.2} />
        </span>
        <span className={`brand-edition-title ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
          {t.brandTag}
        </span>
      </div>

      {unlocked && (
        <div className="header-nav-links" role="navigation" aria-label="Page sections">
          <button
            type="button"
            className={`header-nav-link ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
            onClick={() => onJumpToSection('wish-card-section')}
          >
            {t.navWishLabel}
          </button>
          <button
            type="button"
            className={`header-nav-link ${lang === 'ur' ? 'font-urdu-ui' : ''}`}
            onClick={() => onJumpToSection('explore-section')}
          >
            {t.navExploreLabel}
          </button>
        </div>
      )}

      <nav className="header-actions" aria-label="Primary actions">
        <LanguageSwitcher lang={lang} onChange={onChangeLanguage} compact />

        {unlocked && (
          <>
            <button
              type="button"
              className="btn-glass btn-compact-mobile"
              onClick={onLaunchFireworks}
              title={t.fireworksBtn}
              aria-label={t.fireworksBtn}
            >
              <PartyPopper size={16} />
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

            <button type="button" className="btn-gold btn-header-share" onClick={onOpenShare} aria-label={t.shareBtn}>
              <Share2 size={16} />
              <span className="label-share-text">{t.shareBtn}</span>
            </button>
          </>
        )}
      </nav>
    </header>
  );
};
