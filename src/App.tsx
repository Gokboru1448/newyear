import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Check, PartyPopper, Share2 } from 'lucide-react';
import { NEW_YEAR_QUOTES, getPersonalizedQuoteForName, getQuoteById } from '../shared/quotes.js';
import type { CardImageId, CardThemeId, Language } from '../shared/types.js';
import { CountdownPanel } from './components/CountdownPanel.js';
import { CustomCursor } from './components/CustomCursor.js';
import { HeaderBar } from './components/HeaderBar.js';
import { NameGateModal } from './components/NameGateModal.js';
import type { NewYearSceneHandle } from './components/NewYearScene3D.js';
import { QrGenioCard } from './components/QrGenioCard.js';
import { SoulVoiceCard } from './components/SoulVoiceCard.js';
import { TiltCard3D } from './components/TiltCard3D.js';
import { WishCard } from './components/WishCard.js';
import { useSoundEffect } from './hooks/useSoundEffect.js';
import { TRANSLATIONS } from './i18n/translations.js';
import {
  fetchShareRecord,
  parseShareFromLocation,
  type IncomingShareData,
} from './utils/shareUrl.js';

const LazyNewYearScene3D = lazy(() => import('./components/NewYearScene3D.js'));
const LazyShareWishModal = lazy(() =>
  import('./components/ShareWishModal.js').then((m) => ({ default: m.ShareWishModal })),
);

const URDU_FONT_LINK_ID = 'ny2027-urdu-fonts';
const URDU_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap';

function ensureUrduFontsLoaded(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(URDU_FONT_LINK_ID)) return;
  const link = document.createElement('link');
  link.id = URDU_FONT_LINK_ID;
  link.rel = 'stylesheet';
  link.href = URDU_FONT_HREF;
  document.head.appendChild(link);
}

function getInitialLanguage(sharedLang?: Language): Language {
  if (sharedLang) return sharedLang;
  try {
    const saved = window.localStorage.getItem('ny2027_lang');
    if (saved === 'ur' || saved === 'roman' || saved === 'en') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'en';
}

export const App: React.FC = () => {
  const initialParsed = useMemo(() => parseShareFromLocation(window.location.search), []);

  const [lang, setLang] = useState<Language>(() =>
    getInitialLanguage(initialParsed.fallback?.language),
  );
  const [visitorName, setVisitorName] = useState<string>('');
  const [incomingShare, setIncomingShare] = useState<IncomingShareData | null>(
    initialParsed.fallback,
  );
  const [activeQuoteId, setActiveQuoteId] = useState<number>(
    initialParsed.fallback?.quoteId ?? NEW_YEAR_QUOTES[0].id,
  );
  const [customQuoteOverride, setCustomQuoteOverride] = useState<string | undefined>(
    initialParsed.fallback?.customQuote,
  );
  const [useCustomCatQuote, setUseCustomCatQuote] = useState<boolean>(
    Boolean(initialParsed.fallback?.customCategory && !initialParsed.fallback?.customQuote),
  );
  const [activeCardTheme, setActiveCardTheme] = useState<CardThemeId | undefined>(
    initialParsed.fallback?.cardTheme,
  );
  const [activeCardImage, setActiveCardImage] = useState<CardImageId | undefined>(
    initialParsed.fallback?.cardImage,
  );
  const [quotePulseKey, setQuotePulseKey] = useState(0);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const sceneRef = useRef<NewYearSceneHandle | null>(null);
  const {
    playFireworkBurst,
    playGrandFireworks,
    playShareSuccessChime,
    playSparkleChime,
  } = useSoundEffect();

  const t = TRANSLATIONS[lang];
  const unlocked = visitorName.length > 0;

  useEffect(() => {
    document.documentElement.lang = lang === 'roman' ? 'en' : lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    if (lang === 'ur') {
      ensureUrduFontsLoaded();
    }
    try {
      window.localStorage.setItem('ny2027_lang', lang);
    } catch {
      // Ignore storage restriction
    }
  }, [lang]);

  useEffect(() => {
    if (!initialParsed.shareId) return;
    let active = true;
    void fetchShareRecord(initialParsed.shareId).then((record) => {
      if (!active || !record) return;
      setIncomingShare(record);
      setActiveQuoteId(record.quoteId);
      setCustomQuoteOverride(record.customQuote);
      setUseCustomCatQuote(Boolean(record.customCategory && !record.customQuote));
      setActiveCardTheme(record.cardTheme);
      setActiveCardImage(record.cardImage);
      setLang(record.language);
    });
    return () => {
      active = false;
    };
  }, [initialParsed.shareId]);

  const activeQuote = useMemo(() => getQuoteById(activeQuoteId), [activeQuoteId]);

  const handleChangeLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang);
  }, []);

  const handleJumpToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSubmitName = useCallback(
    (name: string) => {
      setVisitorName(name);
      if (!incomingShare) {
        const personalized = getPersonalizedQuoteForName(name);
        setActiveQuoteId(personalized.id);
        setCustomQuoteOverride(undefined);
        setUseCustomCatQuote(false);
      }
      setQuotePulseKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
      sceneRef.current?.launchGrandCelebration();
      playGrandFireworks();
    },
    [incomingShare, playGrandFireworks],
  );

  const handleNextQuote = useCallback(() => {
    setCustomQuoteOverride(undefined);
    setUseCustomCatQuote(false);
    setActiveQuoteId((currentId) => {
      const idx = NEW_YEAR_QUOTES.findIndex((q) => q.id === currentId);
      const next = NEW_YEAR_QUOTES[(idx + 1) % NEW_YEAR_QUOTES.length];
      return next.id;
    });
    setQuotePulseKey((k) => k + 1);
    sceneRef.current?.launchBurst(0.5, 0.35, 80);
    playSparkleChime();
  }, [playSparkleChime]);

  const handleLaunchFireworks = useCallback(() => {
    sceneRef.current?.launchGrandCelebration();
    playGrandFireworks();
  }, [playGrandFireworks]);

  const handleCanvasClickBurst = useCallback(() => {
    playFireworkBurst(0);
  }, [playFireworkBurst]);

  const handleResetName = useCallback(() => {
    setVisitorName('');
    setShareModalOpen(false);
  }, []);

  const handlePreviewAsRecipient = useCallback((shareUrl: string) => {
    const parsedUrl = new URL(shareUrl);
    window.history.pushState({}, '', `${parsedUrl.pathname}${parsedUrl.search}`);
    const parsed = parseShareFromLocation(parsedUrl.search);
    setIncomingShare(parsed.fallback);
    setCustomQuoteOverride(parsed.fallback?.customQuote);
    setUseCustomCatQuote(Boolean(parsed.fallback?.customCategory && !parsed.fallback?.customQuote));
    setActiveCardTheme(parsed.fallback?.cardTheme);
    setActiveCardImage(parsed.fallback?.cardImage);
    if (parsed.fallback) {
      setActiveQuoteId(parsed.fallback.quoteId);
      setLang(parsed.fallback.language);
    }
    if (parsed.shareId) {
      void fetchShareRecord(parsed.shareId).then((record) => {
        if (!record) return;
        setIncomingShare(record);
        setActiveQuoteId(record.quoteId);
        setCustomQuoteOverride(record.customQuote);
        setUseCustomCatQuote(Boolean(record.customCategory && !record.customQuote));
        setActiveCardTheme(record.cardTheme);
        setActiveCardImage(record.cardImage);
        setLang(record.language);
      });
    }
    setShareModalOpen(false);
    setVisitorName('');
  }, []);

  return (
    <div className={`app-shell ${lang === 'ur' ? 'is-rtl' : 'is-ltr'}`}>
      <CustomCursor />

      <Suspense fallback={<div className="scene-3d-fallback" aria-hidden="true" />}>
        <LazyNewYearScene3D
          ref={sceneRef}
          unlocked={unlocked}
          onCanvasClickBurst={handleCanvasClickBurst}
        />
      </Suspense>

      <HeaderBar
        lang={lang}
        t={t}
        unlocked={unlocked}
        onChangeLanguage={handleChangeLanguage}
        onLaunchFireworks={handleLaunchFireworks}
        onOpenShare={() => setShareModalOpen(true)}
        onResetName={handleResetName}
        onJumpToSection={handleJumpToSection}
      />

      {!unlocked ? (
        <NameGateModal
          lang={lang}
          t={t}
          hasIncomingShare={Boolean(incomingShare)}
          onChangeLanguage={handleChangeLanguage}
          onSubmitName={handleSubmitName}
        />
      ) : (
        <main className="main-stage">
          <section className="hero-landing-stage">
            <div className="hero-section">
              <div className="pill-badge hero-pill">
                <PartyPopper size={14} />
                <span>{t.heroBadge}</span>
              </div>

              <div className="hero-3d-year-wrap" aria-hidden="true">
                <span className="hero-3d-year-shadow">2027</span>
                <span className="hero-3d-year">2027</span>
              </div>

              <h1
                className={`hero-greeting ${
                  lang === 'ur' ? 'font-urdu-display' : 'font-display'
                }`}
              >
                {t.heroGreetingPrefix}{' '}
                <span className="hero-visitor-name">{visitorName}</span>
                {t.heroGreetingSuffix}
              </h1>

              <p className={`hero-subtitle ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                {t.heroSubtitle}
              </p>
            </div>

            <CountdownPanel lang={lang} t={t} />

            <div className="hero-scroll-cta-wrap">
              <button
                type="button"
                className="btn-glass hero-scroll-btn"
                onClick={() => handleJumpToSection('wish-card-section')}
              >
                <span>{incomingShare ? t.heroExploreSharedBtn : t.heroExploreBtn}</span>
                <ArrowDown size={16} className="hero-scroll-arrow" />
              </button>
            </div>
          </section>

          <section id="wish-card-section" className="wish-section section-anchor">
            <WishCard
              lang={lang}
              t={t}
              visitorName={visitorName}
              quote={activeQuote}
              customQuoteText={customQuoteOverride}
              useCustomCategoryQuote={useCustomCatQuote}
              cardTheme={activeCardTheme}
              cardImage={activeCardImage}
              incomingShare={incomingShare}
              quotePulseKey={quotePulseKey}
              onNextQuote={handleNextQuote}
              onBurst={handleLaunchFireworks}
              onOpenShare={() => setShareModalOpen(true)}
            />
          </section>

          <section id="explore-section" className="explore-section section-anchor">
            <div className="explore-section-head">
              <span className="section-eyebrow">{t.exploreEyebrow}</span>
              <h2 className={`explore-heading ${lang === 'ur' ? 'font-urdu-display' : 'font-display'}`}>
                {t.exploreTitle}
              </h2>
              <p className={`explore-sub ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                {t.exploreSubtitle}
              </p>
            </div>

            <div className="explore-grid">
              <TiltCard3D className="explore-card glass-panel glass-interactive" maxTiltDeg={4}>
                <div className="explore-card-inner">
                  <span className="pill-badge">
                    <Share2 size={13} />
                    <span>{t.brandTag}</span>
                  </span>
                  <h3
                    className={`explore-card-title ${
                      lang === 'ur' ? 'font-urdu-display' : 'font-display'
                    }`}
                  >
                    {t.shareCardCtaTitle}
                  </h3>
                  <p className={`explore-card-desc ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                    {t.shareCardCtaDesc}
                  </p>

                  <ul className={`qr-feature-list ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
                    <li>
                      <Check size={16} className="feature-check-icon" />
                      <span>{t.shareFeature1}</span>
                    </li>
                    <li>
                      <Check size={16} className="feature-check-icon" />
                      <span>{t.shareFeature2}</span>
                    </li>
                    <li>
                      <Check size={16} className="feature-check-icon" />
                      <span>{t.shareFeature3}</span>
                    </li>
                  </ul>

                  <div className="explore-card-actions">
                    <button
                      type="button"
                      className="btn-gold btn-full"
                      onClick={() => setShareModalOpen(true)}
                    >
                      <Share2 size={17} />
                      <span>{t.shareCardCtaBtn}</span>
                      {lang === 'ur' ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
                    </button>
                  </div>
                </div>
              </TiltCard3D>

              <SoulVoiceCard lang={lang} t={t} />

              <QrGenioCard lang={lang} t={t} />
            </div>
          </section>

          <footer className="site-footer">
            <p className={`footer-brand-line ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
              {t.footerMadeBy}
            </p>
            <p className={`footer-copyright-line ${lang === 'ur' ? 'font-urdu-ui' : ''}`}>
              {t.footerCopyright}
            </p>
          </footer>
        </main>
      )}

      {shareModalOpen && (
        <Suspense fallback={null}>
          <LazyShareWishModal
            isOpen={shareModalOpen}
            lang={lang}
            t={t}
            defaultSenderName={visitorName}
            activeQuoteId={activeQuoteId}
            onClose={() => setShareModalOpen(false)}
            onShareGenerated={playShareSuccessChime}
            onPreviewAsRecipient={handlePreviewAsRecipient}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;
