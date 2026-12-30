import type { Language } from '../../shared/types.js';

export interface TranslationBundle {
  brandTag: string;
  switchLangLabel: string;
  fireworksBtn: string;
  shareBtn: string;
  soundOn: string;
  soundOff: string;
  changeName: string;
  gateBadge: string;
  gateTitle: string;
  gateSubtitle: string;
  gateSharedTeaser: string;
  gateInputLabel: string;
  gateInputPlaceholder: string;
  gateErrorEmpty: string;
  gateSubmitBtn: string;
  gateHint: string;
  heroBadge: string;
  heroGreetingPrefix: string;
  heroGreetingSuffix: string;
  heroSubtitle: string;
  countdownTitle: string;
  countdownArrivedTitle: string;
  countdownArrivedSubtitle: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  quoteSectionLabel: string;
  newQuoteBtn: string;
  celebrateBtn: string;
  sharedByLabel: string;
  bestWishesByLabel: string;
  personalNoteLabel: string;
  viewsLabel: string;
  sendYourOwnBtn: string;
  shareCardCtaTitle: string;
  shareCardCtaDesc: string;
  shareCardCtaBtn: string;
  shareModalTitle: string;
  shareModalSubtitle: string;
  shareSenderLabel: string;
  shareSenderPlaceholder: string;
  shareQuoteLabel: string;
  shareNoteLabel: string;
  shareNotePlaceholder: string;
  shareGenerateBtn: string;
  shareGenerating: string;
  shareReadyTitle: string;
  shareCopyBtn: string;
  shareCopiedBtn: string;
  shareWhatsAppBtn: string;
  shareNativeBtn: string;
  sharePreviewBtn: string;
  shareCloseBtn: string;
  shareStorageNote: string;
  footerNote: string;
  interactiveHint: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandTag: '2027 EDITION',
    switchLangLabel: 'اردو',
    fireworksBtn: 'Fireworks',
    shareBtn: 'Share Wish',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    changeName: 'Change Name',
    gateBadge: 'NEW YEAR 2027 CELEBRATION',
    gateTitle: 'Enter Your Name',
    gateSubtitle: 'Unlock a personalized 3D New Year quote and radiant celebration crafted just for you.',
    gateSharedTeaser: 'Someone sent you a special 2027 New Year Blessing — enter your name to reveal it!',
    gateInputLabel: 'Your Name',
    gateInputPlaceholder: 'e.g. Ayesha, Ali, Usman...',
    gateErrorEmpty: 'Please enter your name first so we can personalize your New Year wish.',
    gateSubmitBtn: 'Unlock My 2027 Wish',
    gateHint: 'Tip: Move your cursor across the 3D sky & click anywhere for fireworks',
    heroBadge: 'WELCOME TO 2027',
    heroGreetingPrefix: 'Happy New Year 2027,',
    heroGreetingSuffix: '!',
    heroSubtitle:
      'May every constellation above align for your peace, growth, and unforgettable moments throughout the coming year.',
    countdownTitle: 'COUNTDOWN TO MIDNIGHT 2027',
    countdownArrivedTitle: '2027 HAS ARRIVED!',
    countdownArrivedSubtitle: 'Cheers to fresh horizons, golden mornings, and radiant dreams.',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    quoteSectionLabel: 'YOUR PERSONALIZED 2027 BLESSING',
    newQuoteBtn: 'Next Quote',
    celebrateBtn: 'Launch Burst',
    sharedByLabel: 'Shared by',
    bestWishesByLabel: 'Best Wishes by',
    personalNoteLabel: 'Personal Note',
    viewsLabel: 'Opened',
    sendYourOwnBtn: 'Send Your Own Wish Back',
    shareCardCtaTitle: 'Spread the Golden Light of 2027',
    shareCardCtaDesc:
      'Create a personalized link with your name. When your friend enters their name, they will receive their blessing with "Shared by & Best Wishes by" your name!',
    shareCardCtaBtn: 'Create & Share Your Link',
    shareModalTitle: 'Share Your 2027 Blessing',
    shareModalSubtitle:
      'When your friend opens this link and enters their name, your name will shine right below their New Year wish.',
    shareSenderLabel: 'Your Name (Shown as Shared By)',
    shareSenderPlaceholder: 'Enter your name...',
    shareQuoteLabel: 'Select Quote to Include',
    shareNoteLabel: 'Optional Personal Note',
    shareNotePlaceholder: 'Write a short warm wish (optional)...',
    shareGenerateBtn: 'Generate Share Link',
    shareGenerating: 'Creating Link...',
    shareReadyTitle: 'Your Personalized Link is Ready',
    shareCopyBtn: 'Copy Link',
    shareCopiedBtn: 'Copied!',
    shareWhatsAppBtn: 'WhatsApp',
    shareNativeBtn: 'Share',
    sharePreviewBtn: 'Test as Recipient',
    shareCloseBtn: 'Close',
    shareStorageNote: 'Powered by Node.js + TypeScript share engine with instant URL resilience.',
    footerNote: 'Crafted in 3D • English & اردو • Happy New Year 2027',
    interactiveHint: 'Click anywhere in the sky to launch 3D fireworks',
  },
  ur: {
    brandTag: 'ایڈیشن 2027',
    switchLangLabel: 'English',
    fireworksBtn: 'آتش بازی',
    shareBtn: 'شیئر کریں',
    soundOn: 'آواز آن',
    soundOff: 'آواز آف',
    changeName: 'نام بدلیں',
    gateBadge: 'نئے سال 2027 کا شاندار جشن',
    gateTitle: 'اپنا نام درج کریں',
    gateSubtitle: 'اپنے نام کے ساتھ نئے سال 2027 کا خاص پیغام، خوبصورت قول اور تھری ڈی جشن دیکھنے کے لیے نام لکھیں۔',
    gateSharedTeaser: 'کسی خاص نے آپ کے لیے نئے سال 2027 کی دعا بھیجی ہے — دیکھنے کے لیے اپنا نام لکھیں!',
    gateInputLabel: 'آپ کا نام',
    gateInputPlaceholder: 'مثال: علی، عائشہ، عثمان...',
    gateErrorEmpty: 'براہِ کرم پہلے اپنا نام درج کریں تاکہ آپ کے لیے مبارکباد تیار کی جا سکے۔',
    gateSubmitBtn: 'نئے سال کی مبارکباد کھولیں',
    gateHint: 'مشورہ: تھری ڈی آسمان پر ماؤس گھمائیں اور آتش بازی کے لیے کہیں بھی کلک کریں',
    heroBadge: 'خوش آمدید 2027',
    heroGreetingPrefix: 'نیا سال 2027 مبارک ہو،',
    heroGreetingSuffix: '!',
    heroSubtitle:
      'دعا ہے کہ آنے والا سال آپ کی زندگی میں سکون، ترقی، خوشیاں اور یادگار لمحات لے کر آئے۔',
    countdownTitle: 'سال 2027 کے آغاز میں باقی وقت',
    countdownArrivedTitle: 'نیا سال 2027 مبارک!',
    countdownArrivedSubtitle: 'نئے خوابوں، سنہری صبحوں اور بے شمار کامیابیوں کا آغاز۔',
    days: 'دن',
    hours: 'گھنٹے',
    minutes: 'منٹ',
    seconds: 'سیکنڈ',
    quoteSectionLabel: 'آپ کے لیے نئے سال 2027 کا خاص قول',
    newQuoteBtn: 'نیا قول دیکھیں',
    celebrateBtn: 'آتش بازی چلائیں',
    sharedByLabel: 'شیئر کردہ از',
    bestWishesByLabel: 'نیک تمنائیں از',
    personalNoteLabel: 'خاص پیغام',
    viewsLabel: 'مرتبہ کھولا گیا',
    sendYourOwnBtn: 'اپنی طرف سے بھی مبارکباد بھیجیں',
    shareCardCtaTitle: 'نئے سال کی خوشیاں اپنوں کے ساتھ بانٹیں',
    shareCardCtaDesc:
      'اپنے نام کے ساتھ خاص لنک بنائیں۔ جب آپ کے دوست اپنا نام درج کریں گے تو انہیں مبارکباد کے نیچے آپ کا نام لکھا نظر آئے گا!',
    shareCardCtaBtn: 'اپنا شیئر لنک بنائیں',
    shareModalTitle: 'اپنی 2027 مبارکباد شیئر کریں',
    shareModalSubtitle:
      'جب آپ کا دوست یہ لنک کھول کر اپنا نام لکھے گا تو اسے مبارکباد کے نیچے آپ کا نام نظر آئے گا۔',
    shareSenderLabel: 'آپ کا نام (جو نیچے شو ہوگا)',
    shareSenderPlaceholder: 'اپنا نام لکھیں...',
    shareQuoteLabel: 'شامل کرنے کے لیے قول منتخب کریں',
    shareNoteLabel: 'ذاتی پیغام (اختیاری)',
    shareNotePlaceholder: 'کوئی مختصر دعا یا پیغام لکھیں (اختیاری)...',
    shareGenerateBtn: 'شیئر لنک تیار کریں',
    shareGenerating: 'لنک بن رہا ہے...',
    shareReadyTitle: 'آپ کا خاص لنک تیار ہے',
    shareCopyBtn: 'لنک کاپی کریں',
    shareCopiedBtn: 'کاپی ہوگیا!',
    shareWhatsAppBtn: 'واٹس ایپ',
    shareNativeBtn: 'شیئر',
    sharePreviewBtn: 'دوست کے طور پر ٹیسٹ کریں',
    shareCloseBtn: 'بند کریں',
    shareStorageNote: 'Node.js اور TypeScript شیئر سسٹم کے ساتھ محفوظ لنک۔',
    footerNote: 'تھری ڈی ڈیزائن • انگریزی اور اردو • نیا سال 2027 مبارک',
    interactiveHint: 'آسمان پر کہیں بھی کلک کر کے تھری ڈی آتش بازی چلائیں',
  },
};
