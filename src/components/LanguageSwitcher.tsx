import React from 'react';
import type { Language } from '../../shared/types.js';

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
}

const OPTIONS: ReadonlyArray<{ id: Language; label: string; shortLabel: string; isUrdu?: boolean }> = [
  { id: 'en', label: 'English', shortLabel: 'EN' },
  { id: 'roman', label: 'Roman Urdu', shortLabel: 'Roman' },
  { id: 'ur', label: 'اردو', shortLabel: 'اردو', isUrdu: true },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  lang,
  onChange,
  compact = false,
}) => {
  return (
    <div className="lang-segmented" role="group" aria-label="Language selector">
      {OPTIONS.map((opt) => {
        const active = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            className={`lang-seg-btn ${active ? 'is-active' : ''} ${
              opt.isUrdu ? 'font-urdu-ui' : ''
            }`}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
};
