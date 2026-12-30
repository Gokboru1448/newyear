import React from 'react';
import type { Language } from '../../shared/types.js';
import type { TranslationBundle } from '../i18n/translations.js';
import { useCountdown } from '../hooks/useCountdown.js';

interface CountdownPanelProps {
  lang: Language;
  t: TranslationBundle;
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

export const CountdownPanel: React.FC<CountdownPanelProps> = ({ lang, t }) => {
  const countdown = useCountdown();

  if (countdown.arrived) {
    return (
      <section className="countdown-section" aria-label={t.countdownArrivedTitle}>
        <div className="arrived-banner glass-panel">
          <span className={`arrived-title ${lang === 'ur' ? 'font-urdu-display' : 'font-display'}`}>
            {t.countdownArrivedTitle}
          </span>
          <p className={`arrived-sub ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
            {t.countdownArrivedSubtitle}
          </p>
        </div>
      </section>
    );
  }

  const units = [
    { label: t.days, value: padTwo(countdown.days) },
    { label: t.hours, value: padTwo(countdown.hours) },
    { label: t.minutes, value: padTwo(countdown.minutes) },
    { label: t.seconds, value: padTwo(countdown.seconds) },
  ];

  return (
    <section className="countdown-section" aria-label={t.countdownTitle}>
      <p className="section-eyebrow">{t.countdownTitle}</p>
      <div className="countdown-grid" dir="ltr">
        {units.map((unit) => (
          <div key={unit.label} className="countdown-tile glass-panel">
            <span className="countdown-value">{unit.value}</span>
            <span className={`countdown-label ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
