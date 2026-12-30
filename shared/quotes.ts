import type { NewYearQuote } from './types.js';

export const NEW_YEAR_QUOTES: readonly NewYearQuote[] = [
  {
    id: 1,
    category: {
      en: 'New Beginnings',
      ur: 'نیا آغاز',
    },
    quote: {
      en: 'May 2027 open doors you never knew existed, illuminate every step with purpose, and turn your quietest prayers into radiant realities.',
      ur: 'دعا ہے کہ 2027 آپ کے لیے خوشیوں کے نئے دروازے کھولے، آپ کے ہر قدم کو روشنی بخشے، اور آپ کی ہر خاموش دعا کو خوبصورت حقیقت میں بدل دے۔',
    },
  },
  {
    id: 2,
    category: {
      en: 'Peace & Grace',
      ur: 'سکون اور برکت',
    },
    quote: {
      en: 'Leave behind the weight of yesterday and step into 2027 with a heart full of gratitude, courage in your stride, and peace that outshines every storm.',
      ur: 'کل کے بوجھ کو پیچھے چھوڑ کر شکر گزاری، حوصلے اور دل کے سکون کے ساتھ 2027 میں قدم رکھیں — نیا سال آپ کی زندگی کو نور سے بھر دے۔',
    },
  },
  {
    id: 3,
    category: {
      en: 'Success & Growth',
      ur: 'کامیابی و ترقی',
    },
    quote: {
      en: 'Here is to a year of fearless ambitions, meaningful milestones, and mornings that greet you with warmth, clarity, and unstoppable momentum.',
      ur: 'یہ نیا سال بے خوف خوابوں، شاندار کامیابیوں، اور ایسی روشن صبحوں کا سال ہو جو ہر دن نئی امید اور تازہ عزم لے کر آئیں۔',
    },
  },
  {
    id: 4,
    category: {
      en: 'Joy & Togetherness',
      ur: 'محبت اور خوشیاں',
    },
    quote: {
      en: 'May your home overflow with laughter, your friendships grow deeper, and every month of 2027 bring moments worth remembering forever.',
      ur: 'اللہ کرے آپ کا گھر مسکراہٹوں سے آباد رہے، رشتے مزید مضبوط ہوں، اور 2027 کا ہر مہینہ یادگار خوشیاں لے کر آئے۔',
    },
  },
  {
    id: 5,
    category: {
      en: 'Inner Radiance',
      ur: 'اندرونی روشنی',
    },
    quote: {
      en: 'As the midnight sky bursts with gold, remember: you carry the light inside you. Shine boldly, love deeply, and make 2027 extraordinary.',
      ur: 'جب آدھی رات کا آسمان سنہری روشنی سے جگمگائے تو یاد رکھیں کہ اصل روشنی آپ کے اندر ہے۔ ہمت سے چمکیں اور 2027 کو یادگار بنائیں۔',
    },
  },
  {
    id: 6,
    category: {
      en: 'Blessings',
      ur: 'رحمتیں اور دعائیں',
    },
    quote: {
      en: 'Twelve fresh chapters, 365 unwritten mornings—may every single page of 2027 be inked with kindness, good health, and endless blessings.',
      ur: 'بارہ نئے باب اور تین سو پینسٹھ روشن صبحیں — دعا ہے کہ 2027 کا ہر صفحہ صحت، محبت، رحمت اور بے شمار برکتوں سے لکھا جائے۔',
    },
  },
  {
    id: 7,
    category: {
      en: 'Bold Horizons',
      ur: 'بلند حوصلے',
    },
    quote: {
      en: "Don't just count the days of 2027—make the days count. Dream bigger, forgive faster, and celebrate how far you have already come.",
      ur: 'صرف 2027 کے دن نہ گنیں، بلکہ ہر دن کو قیمتی بنائیں۔ بڑے خواب دیکھیں، دل صاف رکھیں، اور اپنے سفر پر فخر محسوس کریں۔',
    },
  },
  {
    id: 8,
    category: {
      en: 'Starlight Promise',
      ur: 'روشن مستقبل',
    },
    quote: {
      en: "May every star in tonight's sky reflect a promise of joy, a whisper of hope, and a brighter tomorrow waiting just ahead for you.",
      ur: 'آج کی رات کا ہر چمکتا ستارہ آپ کے لیے خوشی کا وعدہ، امید کی کرن، اور آنے والے روشن کل کی خوشخبری بن جائے۔',
    },
  },
];

export function getQuoteById(id: number): NewYearQuote {
  return NEW_YEAR_QUOTES.find((item) => item.id === id) ?? NEW_YEAR_QUOTES[0];
}

export function getPersonalizedQuoteForName(name: string): NewYearQuote {
  const normalized = name.trim().toLowerCase();
  if (!normalized) return NEW_YEAR_QUOTES[0];
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return NEW_YEAR_QUOTES[hash % NEW_YEAR_QUOTES.length];
}
