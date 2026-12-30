import type {
  CardImageId,
  CardImageMeta,
  CardThemeId,
  CardThemeMeta,
  NewYearQuote,
  QuoteCategoryId,
  QuoteCategoryMeta,
} from './types.js';

export const QUOTE_CATEGORIES: readonly QuoteCategoryMeta[] = [
  {
    id: 'general',
    label: {
      en: 'Inspiration',
      roman: 'Khas Duayein',
      ur: 'خاص دعائیں',
    },
  },
  {
    id: 'family',
    label: {
      en: 'Family',
      roman: 'Family',
      ur: 'فیملی',
    },
  },
  {
    id: 'friends',
    label: {
      en: 'Friends',
      roman: 'Friends',
      ur: 'دوست',
    },
  },
  {
    id: 'bestfriend',
    label: {
      en: 'Best Friend',
      roman: 'Best Friend',
      ur: 'بہترین دوست',
    },
  },
  {
    id: 'wife',
    label: {
      en: 'Wife',
      roman: 'Wife',
      ur: 'بیوی',
    },
  },
  {
    id: 'husband',
    label: {
      en: 'Husband',
      roman: 'Husband',
      ur: 'شوہر',
    },
  },
];

export const CARD_THEMES: readonly CardThemeMeta[] = [
  {
    id: 'royal-gold',
    label: {
      en: 'Royal Gold',
      roman: 'Royal Gold',
      ur: 'شاہی گولڈ',
    },
    accentHex: '#f7d774',
    secondaryHex: '#ff9f43',
    bgGradient: ['#0c1230', '#18143b', '#090d22'],
  },
  {
    id: 'rose-velvet',
    label: {
      en: 'Rose Velvet',
      roman: 'Rose Velvet',
      ur: 'گلابی مخمل',
    },
    accentHex: '#f9a8d4',
    secondaryHex: '#f7d774',
    bgGradient: ['#280c24', '#381234', '#16081a'],
  },
  {
    id: 'aurora-emerald',
    label: {
      en: 'Aurora Emerald',
      roman: 'Aurora Emerald',
      ur: 'نیلم و زمرد',
    },
    accentHex: '#5eead4',
    secondaryHex: '#f7d774',
    bgGradient: ['#082026', '#0e2c3a', '#07111e'],
  },
  {
    id: 'festive-ruby',
    label: {
      en: 'Festive Ruby',
      roman: 'Festive Ruby',
      ur: 'جشنِ یاقوت',
    },
    accentHex: '#fda4af',
    secondaryHex: '#fbbf24',
    bgGradient: ['#2b0b18', '#3c1322', '#140812'],
  },
  {
    id: 'moonlight-pearl',
    label: {
      en: 'Moonlight Pearl',
      roman: 'Moonlight Pearl',
      ur: 'چاندنی موتی',
    },
    accentHex: '#c4b5fd',
    secondaryHex: '#93c5fd',
    bgGradient: ['#131134', '#1e1b4b', '#0c0d24'],
  },
];

export const CARD_IMAGES: readonly CardImageMeta[] = [
  {
    id: 'midnight-fireworks',
    label: {
      en: 'Golden Fireworks',
      roman: 'Golden Fireworks',
      ur: 'سنہری آتش بازی',
    },
    src: '/cards/midnight-fireworks.jpg',
    thumbSrc: '/cards/thumbs/midnight-fireworks.jpg',
    accentHex: '#f7d774',
    secondaryHex: '#ff9f43',
  },
  {
    id: 'candlelight-spark',
    label: {
      en: 'Candlelight Glow',
      roman: 'Candlelight Glow',
      ur: 'شمعِ شب',
    },
    src: '/cards/candlelight-spark.jpg',
    thumbSrc: '/cards/thumbs/candlelight-spark.jpg',
    accentHex: '#fde68a',
    secondaryHex: '#f59e0b',
  },
  {
    id: 'golden-lanterns',
    label: {
      en: 'Sky Lanterns',
      roman: 'Sky Lanterns',
      ur: 'روشن قندیلیں',
    },
    src: '/cards/golden-lanterns.jpg',
    thumbSrc: '/cards/thumbs/golden-lanterns.jpg',
    accentHex: '#fde68a',
    secondaryHex: '#f59e0b',
  },
  {
    id: 'velvet-roses',
    label: {
      en: 'Velvet Petals',
      roman: 'Velvet Petals',
      ur: 'مخملی گلاب',
    },
    src: '/cards/velvet-roses.jpg',
    thumbSrc: '/cards/thumbs/velvet-roses.jpg',
    accentHex: '#fbcfe8',
    secondaryHex: '#f7d774',
  },
  {
    id: 'night-blossoms',
    label: {
      en: 'Night Blossoms',
      roman: 'Night Blossoms',
      ur: 'شبِ گلاب',
    },
    src: '/cards/night-blossoms.jpg',
    thumbSrc: '/cards/thumbs/night-blossoms.jpg',
    accentHex: '#fce7f3',
    secondaryHex: '#f7d774',
  },
  {
    id: 'champagne-silk',
    label: {
      en: 'Champagne Silk',
      roman: 'Champagne Silk',
      ur: 'ریشمی شام',
    },
    src: '/cards/champagne-silk.jpg',
    thumbSrc: '/cards/thumbs/champagne-silk.jpg',
    accentHex: '#f7d774',
    secondaryHex: '#e7d3b0',
  },
  {
    id: 'moonlit-ocean',
    label: {
      en: 'Moonlit Ocean',
      roman: 'Moonlit Ocean',
      ur: 'چاندنی سمندر',
    },
    src: '/cards/moonlit-ocean.jpg',
    thumbSrc: '/cards/thumbs/moonlit-ocean.jpg',
    accentHex: '#fde68a',
    secondaryHex: '#93c5fd',
  },
  {
    id: 'starlit-dunes',
    label: {
      en: 'Starlit Dunes',
      roman: 'Starlit Dunes',
      ur: 'ستاروں بھری رات',
    },
    src: '/cards/starlit-dunes.jpg',
    thumbSrc: '/cards/thumbs/starlit-dunes.jpg',
    accentHex: '#fde68a',
    secondaryHex: '#a5b4fc',
  },
  {
    id: 'city-bokeh',
    label: {
      en: 'Midnight Skyline',
      roman: 'Midnight Skyline',
      ur: 'شہرِ شب',
    },
    src: '/cards/city-bokeh.jpg',
    thumbSrc: '/cards/thumbs/city-bokeh.jpg',
    accentHex: '#fcd34d',
    secondaryHex: '#fb923c',
  },
  {
    id: 'winter-lights',
    label: {
      en: 'Winter Lights',
      roman: 'Winter Lights',
      ur: 'سرمائی روشنی',
    },
    src: '/cards/winter-lights.jpg',
    thumbSrc: '/cards/thumbs/winter-lights.jpg',
    accentHex: '#fde68a',
    secondaryHex: '#cbd5e1',
  },
  {
    id: 'celestial-aurora',
    label: {
      en: 'Aurora Night',
      roman: 'Aurora Night',
      ur: 'کہکشاں شب',
    },
    src: '/cards/celestial-aurora.jpg',
    thumbSrc: '/cards/thumbs/celestial-aurora.jpg',
    accentHex: '#6ee7b7',
    secondaryHex: '#f7d774',
  },
  {
    id: 'liquid-gold',
    label: {
      en: 'Obsidian Gold',
      roman: 'Obsidian Gold',
      ur: 'شاہی سنگِ مرمر',
    },
    src: '/cards/liquid-gold.jpg',
    thumbSrc: '/cards/thumbs/liquid-gold.jpg',
    accentHex: '#f7d774',
    secondaryHex: '#fef08a',
  },
];

const CATEGORY_MAP = new Map<QuoteCategoryId, QuoteCategoryMeta>(
  QUOTE_CATEGORIES.map((c) => [c.id, c]),
);

const CARD_THEME_MAP = new Map<CardThemeId, CardThemeMeta>(
  CARD_THEMES.map((t) => [t.id, t]),
);

const CARD_IMAGE_MAP = new Map<CardImageId, CardImageMeta>(
  CARD_IMAGES.map((img) => [img.id, img]),
);

export function getCategoryMeta(id: QuoteCategoryId): QuoteCategoryMeta {
  return CATEGORY_MAP.get(id) ?? QUOTE_CATEGORIES[0];
}

export function getCardThemeMeta(id?: CardThemeId): CardThemeMeta {
  if (!id) return CARD_THEMES[0];
  return CARD_THEME_MAP.get(id) ?? CARD_THEMES[0];
}

export function getCardImageMeta(id?: CardImageId): CardImageMeta | undefined {
  if (!id) return undefined;
  return CARD_IMAGE_MAP.get(id);
}

export const NEW_YEAR_QUOTES: readonly NewYearQuote[] = [
  // 1. GENERAL / INSPIRATION (7 quotes)
  {
    id: 1,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'May 2027 open doors you never knew existed, illuminate every step with purpose, and turn your quietest prayers into radiant realities.',
      roman:
        'Dua hai ke 2027 aap ke liye khushiyon ke naye darwaze khole, har qadam ko roshni de, aur aap ki har khamosh dua ko khoobsurat haqeeqat bana de.',
      ur: 'دعا ہے کہ 2027 آپ کے لیے خوشیوں کے نئے دروازے کھولے، آپ کے ہر قدم کو روشنی بخشے، اور آپ کی ہر خاموش دعا کو خوبصورت حقیقت میں بدل دے۔',
    },
  },
  {
    id: 2,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: "Leave behind yesterday's weight and step into 2027 with gratitude, quiet courage, and a peace that outshines every storm.",
      roman:
        'Kal ke bojh ko peeche chhor kar shukar guzari, hauslay aur dil ke sukoon ke sath 2027 mein qadam rakhein — naya saal aap ki zindagi ko noor se bhar de.',
      ur: 'کل کے بوجھ کو پیچھے چھوڑ کر شکر گزاری، حوصلے اور دل کے سکون کے ساتھ 2027 میں قدم رکھیں — نیا سال آپ کی زندگی کو نور سے بھر دے۔',
    },
  },
  {
    id: 3,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'Twelve fresh chapters and 365 unwritten mornings—may every single page of 2027 be inked with health, kindness, and endless blessings.',
      roman:
        'Barah naye baab aur 365 roshan subhein — dua hai ke 2027 ka har safha sehat, muhabbat, rehmat aur beshumar barkaton se likha jaye.',
      ur: 'بارہ نئے باب اور تین سو پینسٹھ روشن صبحیں — دعا ہے کہ 2027 کا ہر صفحہ صحت، محبت، رحمت اور بے شمار برکتوں سے لکھا جائے۔',
    },
  },
  {
    id: 4,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'Walk into 2027 knowing your best days are still ahead—may faith guide your choices and joy surprise you every week.',
      roman:
        'Is yaqeen ke sath 2027 mein qadam rakhein ke aap ke behtareen din abhi aane wale hain — dua hai har hafta nayi khushi lekar aaye.',
      ur: 'اس یقین کے ساتھ 2027 میں قدم رکھیں کہ آپ کے بہترین دن ابھی آنے والے ہیں — دعا ہے ہر ہفتہ آپ کے لیے نئی خوشی لائے۔',
    },
  },
  {
    id: 5,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'May 2027 bless your hard work with proud breakthroughs, your evenings with calm, and your heart with reasons to smile daily.',
      roman:
        'Dua hai ke 2027 aap ki mehnat ko shandar kamyabi de, shamon ko sukoon bakhshay, aur dil ko roz muskurane ki wajah de.',
      ur: 'دعا ہے کہ 2027 آپ کی محنت کو شاندار کامیابی دے، شاموں کو سکون بخشے، اور دل کو ہر روز مسکرانے کی وجہ عطا کرے۔',
    },
  },
  {
    id: 6,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'Let 2027 be the year you forgive gently, dream boldly, and discover how bright life becomes when hope leads the way.',
      roman:
        'Dua hai ke 2027 wo saal ho jis mein dil saaf ho, khwab buland hon, aur umeed ki roshni aap ke har raaste ko chamka de.',
      ur: 'دعا ہے کہ 2027 وہ سال ثابت ہو جس میں دل کشادہ ہوں، خواب بلند ہوں، اور امید کی روشنی آپ کے ہر راستے کو منور کر دے۔',
    },
  },
  {
    id: 7,
    categoryId: 'general',
    category: getCategoryMeta('general').label,
    quote: {
      en: 'As midnight turns the calendar to 2027, may peace settle in your soul and abundance greet every effort you make.',
      roman:
        'Jaise hi 2027 ka naya aaghaz ho, dua hai aap ki rooh ko sukoon mile aur aap ki har koshish mein barkat aur kamyabi shamil ho.',
      ur: 'جیسے ہی 2027 کا نیا آغاز ہو، دعا ہے آپ کے دل کو سکون میسر آئے اور آپ کی ہر کوشش میں برکت و کامیابی شامل ہو۔',
    },
  },

  // 2. FAMILY (7 quotes)
  {
    id: 8,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'No treasure shines brighter than a loving family. May 2027 fill our home with laughter, good health, warmth, and blessed moments together.',
      roman:
        'Ek muhabbat karne wali family se barh kar koi daulat nahi. Dua hai ke 2027 hamare ghar ko hansi, sehat, barkat aur khushiyon se abad rakhe.',
      ur: 'محبت کرنے والے خاندان سے بڑھ کر کوئی دولت نہیں۔ دعا ہے کہ 2027 ہمارے گھر کو مسکراہٹوں، صحت، برکت اور خوشگوار لمحات سے آباد رکھے۔',
    },
  },
  {
    id: 9,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'Through every season, family is the anchor of the heart. Wishing our dearest ones a peaceful, prosperous, and deeply joyful 2027.',
      roman:
        'Har mausam mein family hi dil ka sahara hoti hai. Apne sab pyaron ke liye dua hai ke 2027 aman, taraqqi aur khushiyon se bhara ho.',
      ur: 'ہر موسم میں خاندان ہی دل کا اصل سہارا ہوتا ہے۔ دعا ہے کہ سال 2027 ہمارے پیاروں کے لیے سکون، ترقی اور خوشیوں سے بھرا ہو۔',
    },
  },
  {
    id: 10,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'May our family table stay full of shared stories, warm prayers, and endless gratitude across every single month of 2027.',
      roman:
        'Dua hai ke 2027 ke har mahine hamare ghar mein pyari baatein, dil se nikli duayein aur khushiyon ki mehfil saji rahe.',
      ur: 'دعا ہے کہ 2027 کے ہر مہینے ہمارے گھر میں پیاری باتیں، خلوص بھری دعائیں اور خوشیوں کی محفل یونہی سجی رہے۔',
    },
  },
  {
    id: 11,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'Whatever 2027 brings, having family by our side makes us richer than gold. Wishing everyone at home safety, peace, and happiness.',
      roman:
        '2027 jo bhi laye, apni family ka sath duniya ki sab se badi nemat hai. Ghar ke har fard ko sehat, hifazat aur khushiyan mubarak hon.',
      ur: '2027 جو بھی لائے، اپنوں کا ساتھ دنیا کی سب سے بڑی نعمت ہے۔ گھر کے ہر فرد کو صحت، حفاظت اور خوشیاں مبارک ہوں۔',
    },
  },
  {
    id: 12,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'May Allah protect every member of our family in 2027, heal every worry, and multiply the love that binds our hearts together.',
      roman:
        'Allah kare 2027 mein hamari family ka har fard salamat rahe, har pareshani door ho, aur apnon ki muhabbat aur gehri ho jaye.',
      ur: 'اللہ کرے 2027 میں ہمارے خاندان کا ہر فرد سلامت رہے، ہر فکر دور ہو، اور اپنوں کی محبت مزید مضبوط ہو جائے۔',
    },
  },
  {
    id: 13,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'Here is to another year of Sunday dinners, family inside jokes, proud milestones, and memories we will cherish for decades in 2027.',
      roman:
        '2027 mein phir se ghar ki ronakein, hansi mazaq, kamyabiyon ka jashn aur aisi yaadein hon jo zindagi bhar dil ke qareeb rahein.',
      ur: 'دعا ہے کہ 2027 میں گھر کی رونقیں، قہقہے، کامیابیوں کا جشن اور ایسی خوبصورت یادیں ملیں جو عمر بھر دل کے قریب رہیں۔',
    },
  },
  {
    id: 14,
    categoryId: 'family',
    category: getCategoryMeta('family').label,
    quote: {
      en: 'Home is wherever your family is smiling—may 2027 keep every doorstep bright with barakah, harmony, and quiet peace.',
      roman:
        'Ghar wahi jahan family muskurati ho — dua hai ke 2027 mein hamare ghar ki har dehleez par barkat, ittefaq aur sukoon rahe.',
      ur: 'گھر وہی ہے جہاں پیارے مسکراتے ہوں — دعا ہے کہ 2027 میں ہمارے گھر کی ہر دہلیز پر برکت، اتفاق اور سکون رہے۔',
    },
  },

  // 3. FRIENDS (7 quotes)
  {
    id: 15,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: "Good friends turn ordinary days into golden memories. Here's to late-night laughs, fresh adventures, and unstoppable wins together in 2027!",
      roman:
        'Achay dost aam dinon ko bhi yaadgar bana dete hain. 2027 mein aur bhi hansi, naye safar aur beshumar kamyabiyan hum sab ka muqaddar banein!',
      ur: 'اچھے دوست عام دنوں کو بھی سنہری یادوں میں بدل دیتے ہیں۔ دعا ہے کہ 2027 میں ہماری ہنسی، نئے سفر اور کامیابیاں یونہی جاری رہیں!',
    },
  },
  {
    id: 16,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'Distance or busy schedules can never dim true friendship. Wishing you bright mornings, steady success, and endless smiles in 2027!',
      roman:
        'Faaslay aur masroofiyat kabhi sachi dosti ko kam nahi kar saktay. Aap ko 2027 mein roshan subhein, kamyabi aur hamesha ki muskurahat mubarak ho!',
      ur: 'فاصلے اور مصروفیات کبھی سچی دوستی کو مدھم نہیں کر سکتیں۔ دعا ہے کہ 2027 آپ کے لیے روشن صبحیں، کامیابیاں اور لازوال مسکراہٹیں لائے!',
    },
  },
  {
    id: 17,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'Cheers to the friends who showed up, checked in, and kept spirits high—may 2027 reward your kindness tenfold.',
      roman:
        'Un doston ke naam jinhon ne har waqt haal poocha aur hosla diya — dua hai ke 2027 aap ko aap ki neki ka das guna behtar sila de.',
      ur: 'ان مخلص دوستوں کے نام جنہوں نے ہر وقت حال پوچھا اور حوصلہ بڑھایا — دعا ہے کہ 2027 آپ کو آپ کی محبت کا بہترین صلہ دے۔',
    },
  },
  {
    id: 18,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'May 2027 bring our circle more chai conversations, spontaneous road trips, proud promotions, and zero unfulfilled dreams.',
      roman:
        'Dua hai ke 2027 mein hamari mehfilon mein chai ki gap-shap, naye trips, badi kamyabiyan aur har khwab ki takmeel shamil ho.',
      ur: 'دعا ہے کہ 2027 میں ہماری دوستوں کی محفلیں، چائے کی گپ شپ، خوبصورت سفر اور بڑی کامیابیاں یونہی آباد رہیں۔',
    },
  },
  {
    id: 19,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'A genuine friend is a lantern in dark weather—thank you for shining in my life. Wishing you an extraordinary 2027!',
      roman:
        'Sacha dost mushkil waqt mein roshni ka chiragh hota hai — meri zindagi mein shamil rehne ka shukriya. Aap ko 2027 dil se mubarak!',
      ur: 'سچا دوست مشکل وقت میں امید کا چراغ ہوتا ہے — میری زندگی میں شامل رہنے کا شکریہ۔ آپ کو نیا سال 2027 دل سے مبارک ہو!',
    },
  },
  {
    id: 20,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'New calendar, same loyal crew—may 2027 keep our laughter loud, our goals fearless, and our friendship unbreakable.',
      roman:
        'Naya saal zaroor hai magar yaari wahi purani hai — dua hai 2027 mein hamare qahqahay aur dosti hamesha mazboot rahe.',
      ur: 'کیلنڈر نیا ضرور ہے مگر یاری وہی پرانی اور پکی ہے — دعا ہے 2027 میں ہمارے قہقہے اور دوستی ہمیشہ سلامت رہیں۔',
    },
  },
  {
    id: 21,
    categoryId: 'friends',
    category: getCategoryMeta('friends').label,
    quote: {
      en: 'Happy New Year 2027, my friend! May your wallet stay full, your heart stay light, and every month bring a celebration worth sharing.',
      roman:
        'Naya saal 2027 mubarak dost! Dua hai aap ki jeb bhari rahe, dil halka aur khush rahe, aur har mahina jashn manane ka mauqa de.',
      ur: 'نیا سال 2027 مبارک ہو دوست! دعا ہے آپ کے رزق میں برکت رہے، دل مطمئن رہے، اور ہر مہینہ خوشی منانے کا موقع لائے۔',
    },
  },

  // 4. BEST FRIEND (7 quotes)
  {
    id: 22,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: "You're more than a best friend—you're the family I chose. Thank you for standing beside me; let's make 2027 our greatest chapter yet!",
      roman:
        'Tum sirf best friend nahi, meri chuni hui family ho. Har waqt sath dene ka shukriya — chalo mil kar 2027 ko zindagi ka behtareen saal banate hain!',
      ur: 'تم صرف بہترین دوست نہیں بلکہ میرا چنا ہوا خاندان ہو۔ ہر موڑ پر ساتھ دینے کا شکریہ — آؤ مل کر 2027 کو زندگی کا سب سے یادگار سال بنائیں!',
    },
  },
  {
    id: 23,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'To the one who knows every story and still cheers the loudest for me: may 2027 reward your golden heart with everything you dream of!',
      roman:
        'Us dost ke naam jo meri har kahani jaanta hai aur phir bhi sab se zyada hosla barhata hai: dua hai ke 2027 tumhein tumhare har khwab se nawaze!',
      ur: 'اس دوست کے نام جو میری ہر بات جانتا ہے اور پھر بھی سب سے بڑھ کر حوصلہ دیتا ہے: دعا ہے کہ 2027 تمہیں تمہارے ہر خواب کی تعبیر عطا کرے!',
    },
  },
  {
    id: 24,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'Life gets chaotic, people change, yet my best friend stays constant—wishing you unstoppable joy and big wins all through 2027!',
      roman:
        'Waqt badalta hai, log badaltay hain, magar mera best friend hamesha sath rehta hai — tumhein 2027 ki har khushi aur badi jeet mubarak!',
      ur: 'وقت بدلتا ہے مگر سچا بہترین دوست ہمیشہ ساتھ رہتا ہے — دعا ہے کہ 2027 تمہیں بے شمار خوشیاں اور بڑی کامیابیاں عطا کرے!',
    },
  },
  {
    id: 25,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'No matter how many years pass, nobody replaces our bond. Here is to 365 more days of chaos, honesty, and brotherhood in 2027!',
      roman:
        'Chahe jitne saal guzar jayein, hamari dosti ki jagah koi nahi le sakta. 2027 mein phir se wahi masti, sacha pyar aur sath mubarak!',
      ur: 'چاہے جتنے سال گزر جائیں، ہماری دوستی کی جگہ کوئی نہیں لے سکتا۔ 2027 کے 365 دن بھی ہماری اسی خلوص بھری دوستی کے نام!',
    },
  },
  {
    id: 26,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'You listened to my 2 a.m. worries and turned tears into laughter—may 2027 protect your smile and bless every plan you make.',
      roman:
        'Tum ne meri har pareshani suni aur udasi ko hansi mein badal diya — dua hai ke 2027 tumhari muskurahat ko hamesha salamat rakhe.',
      ur: 'تم نے میری ہر الجھن سنی اور اداسی کو مسکراہٹ میں بدلا — دعا ہے کہ 2027 تمہاری ہنسی کو ہمیشہ سلامت رکھے اور ہر منصوبہ کامیاب کرے۔',
    },
  },
  {
    id: 27,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'If 2027 had an award for being the most irreplaceable human in my life, it would go straight to you, my best friend!',
      roman:
        'Agar 2027 mein zindagi ke sab se anmol dost ka award hota, to bina soche samjhe wo sirf tumhein milta — Happy New Year jigri!',
      ur: 'اگر 2027 میں زندگی کے سب سے انمول انسان کا کوئی اعزاز ہوتا تو وہ بلا شبہ صرف تمہارے نام ہوتا، میرے بہترین دوست!',
    },
  },
  {
    id: 28,
    categoryId: 'bestfriend',
    category: getCategoryMeta('bestfriend').label,
    quote: {
      en: 'Growing older is optional, growing closer as best friends is guaranteed—let us conquer 2027 side by side!',
      roman:
        'Umar chahe jitni barh jaye, hamari dosti hamesha jawan rahegi — chalo 2027 ko mil kar fatah karte hain!',
      ur: 'عمر چاہے جتنی بڑھ جائے، ہماری دوستی ہمیشہ تازہ رہے گی — آؤ 2027 کے ہر میدان کو مل کر سر کرتے ہیں!',
    },
  },

  // 5. WIFE (7 quotes)
  {
    id: 29,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'Every year with you feels like a quiet blessing. Thank you for turning our house into a home—wishing my wonderful wife a radiant 2027 filled with love.',
      roman:
        'Tumhare sath guzra har saal ek khoobsurat nemat lagta hai. Hamare ghar ko jannat banane ka shukriya — meri pyari wife ko muhabbat bhara 2027 mubarak!',
      ur: 'تمہارے ساتھ گزرنے والا ہر سال ایک خوبصورت نعمت ہے۔ ہمارے گھر کو محبتوں سے سجانے کا شکریہ — میری پیاری شریکِ حیات کو خوشیوں بھرا 2027 مبارک!',
    },
  },
  {
    id: 30,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'In your smile I found my peace, and in your love my home. May 2027 shower you with grace, laughter, and every joy your heart deserves.',
      roman:
        'Tumhari muskurahat mein mera sukoon aur tumhari muhabbat mein mera ghar hai. Dua hai ke 2027 tumhein har wo khushi de jis ki tum haqdar ho.',
      ur: 'تمہاری مسکراہٹ میں میرا سکون اور تمہاری محبت میں میرا گھر ہے۔ دعا ہے کہ 2027 تمہیں ہر وہ خوشی دے جس کی تم حقدار ہو۔',
    },
  },
  {
    id: 31,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'Out of every wish I could make for 2027, my favorite stays the same: more mornings waking up beside you and watching you shine.',
      roman:
        '2027 ke liye sab se pyari dua aaj bhi wahi hai ke meri har subah tumhare sath ho aur tum hamesha aise hi muskurati raho.',
      ur: '2027 کے لیے میری سب سے خوبصورت دعا آج بھی یہی ہے کہ میری ہر صبح تمہارے ساتھ روشن ہو اور تم یونہی مسکراتی رہو۔',
    },
  },
  {
    id: 32,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'Thank you for your patience, your warmth, and the quiet magic you bring into every room. Happy New Year 2027, my beloved wife.',
      roman:
        'Tumhare sabar, tumhare pyar aur har lamhe ko khaas banane ka shukriya — meri jaan aur pyari wife ko Naya Saal 2027 dil se mubarak!',
      ur: 'تمہارے صبر، خلوص اور ہر لمحے کو خاص بنانے کا شکریہ — میری پیاری بیوی کو نیا سال 2027 دل کی گہرائیوں سے مبارک!',
    },
  },
  {
    id: 33,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'May 2027 give you gentle days, fulfilled prayers, good health, and endless moments where you feel truly cherished and adored.',
      roman:
        'Dua hai ke 2027 tumhare liye aasaan din, qabool duayein, behtareen sehat aur har pal beinteha pyar aur izzat lekar aaye.',
      ur: 'دعا ہے کہ 2027 تمہارے لیے آسانیاں، قبول دعائیں، بہترین صحت اور ہر پل بے شمار محبت و عزت لے کر آئے۔',
    },
  },
  {
    id: 34,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'Years pass, seasons shift, yet choosing you remains the greatest decision of my life. Here is to loving you even deeper in 2027.',
      roman:
        'Saal guzarte hain magar tumhara sath meri zindagi ka sab se khoobsurat faisla hai — 2027 mein hamari muhabbat aur bhi gehri ho.',
      ur: 'سال گزرتے ہیں مگر تمہیں زندگی کا ساتھی چننا میرا سب سے حسین فیصلہ ہے — 2027 میں بھی ہماری محبت یونہی بڑھتی رہے۔',
    },
  },
  {
    id: 35,
    categoryId: 'wife',
    category: getCategoryMeta('wife').label,
    quote: {
      en: 'You are my favorite chapter in every year. Wishing my queen a dazzling 2027 filled with peace, travel, and sweet surprises.',
      roman:
        'Har saal ka mera sab se pyara hissa sirf tum ho. Meri zindagi ki malika ko 2027 mein sukoon, safar aur meethi khushiyan mubarak!',
      ur: 'ہر سال کا میرا سب سے حسین باب صرف تم ہو۔ میری شریکِ حیات کو 2027 میں سکون، خوبصورت لمحات اور پیاری خوشیاں مبارک!',
    },
  },

  // 6. HUSBAND (7 quotes)
  {
    id: 36,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'Walking through life beside you is my favorite journey. Wishing my amazing husband a 2027 full of strength, success, peace, and endless smiles.',
      roman:
        'Tumhare sath zindagi ka safar tay karna meri sab se pyari dua hai. Mere behtareen husband ko 2027 mein kamyabi, sehat, sukoon aur hamesha ki khushiyan mubarak!',
      ur: 'تمہارے ساتھ زندگی کا سفر طے کرنا میری سب سے پیاری خواہش کی تکمیل ہے۔ میرے پیارے ہمسفر کو 2027 میں کامیابی، صحت، سکون اور خوشیاں مبارک!',
    },
  },
  {
    id: 37,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'Thank you for being my strength, my partner, and my peace. May 2027 bring you proud milestones and bless every path you walk.',
      roman:
        'Mera sahara, mera humsafar aur mera sukoon banne ka shukriya. Dua hai ke 2027 tumhare liye izzat, kamyabi aur beshumar barkatein lekar aaye.',
      ur: 'میرا سہارا، میرا ہمسفر اور میرا سکون بننے کا شکریہ۔ دعا ہے کہ 2027 تمہارے لیے عزت، کامیابی اور بے شمار برکتیں لے کر آئے۔',
    },
  },
  {
    id: 38,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'Watching how hard you work for our dreams inspires me every day—may 2027 reward your efforts with ease, health, and abundance.',
      roman:
        'Hamare khwabon ke liye tumhari mehnat dekh kar dil fakhar se bhar jata hai — dua hai 2027 tumhein sehat, aasani aur behtareen rizq de.',
      ur: 'ہمارے خوابوں کے لیے تمہاری محنت دیکھ کر دل فخر سے بھر جاتا ہے — دعا ہے 2027 تمہیں صحت، آسانیاں اور رزقِ کثیر عطا کرے۔',
    },
  },
  {
    id: 39,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'No matter how busy life gets, my hand stays forever in yours. Happy New Year 2027 to the man who makes every day feel safe and bright.',
      roman:
        'Zindagi chahe jitni masroof ho, mera hath hamesha tumhare hath mein rahega — mere pyare husband ko muhabbat bhara 2027 mubarak!',
      ur: 'زندگی چاہے جتنی مصروف ہو، میرا ہاتھ ہمیشہ تمہارے ہاتھ میں رہے گا — میرے پیارے شوہر کو خوشیوں بھرا نیا سال 2027 مبارک!',
    },
  },
  {
    id: 40,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'May Allah guard your health, elevate your honor, and grant every silent prayer in your heart throughout 2027, my dear husband.',
      roman:
        'Allah kare 2027 mein tumhari sehat hamesha achi rahe, izzat aur martaba buland ho, aur dil ki har khamosh dua poori ho.',
      ur: 'اللہ کرے 2027 میں تمہاری صحت ہمیشہ اچھی رہے، عزت و وقار بلند ہو، اور دل کی ہر خاموش دعا پوری ہو، میرے پیارے شوہر۔',
    },
  },
  {
    id: 41,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'From quiet morning teas to big life victories, every memory is sweeter with you—here is to another blessed year together in 2027.',
      roman:
        'Subah ki chai se lekar badi jeet tak, har lamha tumhare sath aur pyara lagta hai — chalo 2027 ko bhi ek sath yaadgar banate hain.',
      ur: 'صبح کی چائے سے لے کر بڑی کامیابیوں تک، ہر لمحہ تمہارے ساتھ خوبصورت لگتا ہے — دعا ہے 2027 بھی ہمارا ساتھ یونہی سجا رہے۔',
    },
  },
  {
    id: 42,
    categoryId: 'husband',
    category: getCategoryMeta('husband').label,
    quote: {
      en: 'You are not just my husband; you are my best friend and greatest blessing. Wishing you a joyful, confident, and golden 2027!',
      roman:
        'Tum sirf mere husband nahi, mere behtareen dost aur sab se badi dua ho. Tumhein 2027 ki har kamyabi aur muskurahat mubarak ho!',
      ur: 'تم صرف میرے شوہر نہیں بلکہ میرے بہترین دوست اور سب سے بڑی نعمت ہو۔ تمہیں 2027 کی ہر کامیابی اور خوشی مبارک ہو!',
    },
  },
];

export function getQuoteById(id: number): NewYearQuote {
  return NEW_YEAR_QUOTES.find((item) => item.id === id) ?? NEW_YEAR_QUOTES[0];
}

export function getQuotesByCategory(categoryId: QuoteCategoryId): NewYearQuote[] {
  return NEW_YEAR_QUOTES.filter((item) => item.categoryId === categoryId);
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
