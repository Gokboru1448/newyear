import type { Language } from '../../shared/types.js';

export interface TranslationBundle {
  brandTag: string;
  navWishLabel: string;
  navExploreLabel: string;
  fireworksBtn: string;
  shareBtn: string;
  changeName: string;
  gateBadge: string;
  gateTitle: string;
  gateSubtitle: string;
  gateSharedTeaser: string;
  gateInputLabel: string;
  gateInputPlaceholder: string;
  gateErrorEmpty: string;
  gateSubmitBtn: string;
  gateCopyright: string;
  heroBadge: string;
  heroGreetingPrefix: string;
  heroGreetingSuffix: string;
  heroSubtitle: string;
  heroExploreBtn: string;
  heroExploreSharedBtn: string;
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
  downloadCardBtn: string;
  sharedByLabel: string;
  bestWishesByLabel: string;
  personalNoteLabel: string;
  viewsLabel: string;
  sendYourOwnBtn: string;
  exploreEyebrow: string;
  exploreTitle: string;
  exploreSubtitle: string;
  shareCardCtaTitle: string;
  shareCardCtaDesc: string;
  shareFeature1: string;
  shareFeature2: string;
  shareFeature3: string;
  shareCardCtaBtn: string;
  qrCardTitlePrefix: string;
  qrCardTitleHighlight: string;
  qrCardSubtitle: string;
  qrFeature1: string;
  qrFeature2: string;
  qrFeature3: string;
  qrPlayEyebrow: string;
  qrPlayTitle: string;
  qrFooterCaption: string;
  soulCardTitlePrefix: string;
  soulCardTitleHighlight: string;
  soulCardSubtitle: string;
  soulFeature1: string;
  soulFeature2: string;
  soulFeature3: string;
  soulPlayEyebrow: string;
  soulFooterCaption: string;
  shareModalTitle: string;
  shareModalSubtitle: string;
  shareSenderLabel: string;
  shareSenderPlaceholder: string;
  shareCategoryLabel: string;
  shareCustomCategoryPill: string;
  shareAddCategoryBtn: string;
  shareTailoredForPrefix: string;
  shareCustomCategoryPlaceholder: string;
  shareCustomCategoryEmptyError: string;
  shareModeSuggested: string;
  shareModeCustom: string;
  shareQuoteLabel: string;
  shareQuotesCountSuffix: string;
  shareCustomQuoteLabel: string;
  shareCustomQuotePlaceholder: string;
  shareCustomQuoteEmptyError: string;
  shareCardThemeLabel: string;
  shareBackdropModeColors: string;
  shareBackdropModeImages: string;
  shareLivePreviewLabel: string;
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
  shareCopyrightNote: string;
  footerMadeBy: string;
  footerCopyright: string;
  dedicatedPrefix: string;
  dedicatedSuffix: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandTag: '2027 EDITION',
    navWishLabel: 'Greeting Card',
    navExploreLabel: 'Explore Options',
    fireworksBtn: 'Fireworks',
    shareBtn: 'Share Wish',
    changeName: 'Change Name',
    gateBadge: 'NEW YEAR CELEBRATION',
    gateTitle: 'Enter Your Name',
    gateSubtitle:
      'Unlock a personalized 3D New Year quote and radiant celebration crafted just for you.',
    gateSharedTeaser:
      'Someone sent you a special 2027 New Year Blessing — enter your name to reveal it!',
    gateInputLabel: 'Your Name',
    gateInputPlaceholder: 'e.g. Ayesha, Ali, Usman...',
    gateErrorEmpty: 'Please enter your name first so we can personalize your New Year wish.',
    gateSubmitBtn: 'Unlock My 2027 Wish',
    gateCopyright: 'Made by Innovexa Technologies  •  © 2027 All Rights Reserved',
    heroBadge: 'NEW YEAR CELEBRATION',
    heroGreetingPrefix: 'Happy New Year 2027,',
    heroGreetingSuffix: '!',
    heroSubtitle:
      'May every moment of the coming year bring you peace, joy, strength, and unforgettable memories.',
    heroExploreBtn: 'Explore Your Card & Options',
    heroExploreSharedBtn: 'Open Your Received Card',
    countdownTitle: 'COUNTDOWN TO MIDNIGHT 2027',
    countdownArrivedTitle: '2027 HAS ARRIVED!',
    countdownArrivedSubtitle: 'Cheers to fresh horizons, golden mornings, and radiant dreams.',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    quoteSectionLabel: 'YOUR PERSONALIZED 2027 GREETING CARD',
    newQuoteBtn: 'Next Quote',
    celebrateBtn: 'Launch Burst',
    downloadCardBtn: 'Save Card',
    sharedByLabel: 'Shared by',
    bestWishesByLabel: 'Best Wishes by',
    personalNoteLabel: 'Personal Note',
    viewsLabel: 'Opened',
    sendYourOwnBtn: 'Send Your Card',
    exploreEyebrow: 'EXPLORE MORE OPTIONS',
    exploreTitle: 'Create, Customize & Surprise',
    exploreSubtitle:
      'Design a bespoke greeting card for anyone special, or turn your wish link into a designer heart-shaped QR code.',
    shareCardCtaTitle: 'Design & Send a 2027 Greeting Card',
    shareCardCtaDesc:
      'Personalize every detail — select your relation, choose a quote or write your own, pick an aesthetic backdrop, and send with your name.',
    shareFeature1: '6 relation presets plus smart custom category analyzer',
    shareFeature2: '42+ trilingual quotes (English, Roman Urdu & اردو) or custom text',
    shareFeature3: '12 realistic backdrops, 5 luxury colors & instant PNG download',
    shareCardCtaBtn: 'Create & Share Your Card',
    qrCardTitlePrefix: 'Send Your Wish in a',
    qrCardTitleHighlight: 'Heart-Shaped QR',
    qrCardSubtitle:
      'Your link is ready — now hide it inside a heart-shaped QR code. Whoever scans it will see your wish open on their phone!',
    qrFeature1: 'Create QR codes in Heart, Star, Circle and Diamond shapes',
    qrFeature2: 'Put your wish link in the QR with your own colors and design',
    qrFeature3: 'A perfect surprise for your New Year status 2027 and greeting cards',
    qrPlayEyebrow: 'DOWNLOAD QR GENIO FREE',
    qrPlayTitle: 'View on Google Play Store',
    qrFooterCaption: 'QR Genio by Innovexa Technologies — tap to download directly from Google Play.',
    soulCardTitlePrefix: 'Explore More Quotes with',
    soulCardTitleHighlight: 'Soul Voice',
    soulCardSubtitle:
      'Want to search even more New Year 2027 wishes or inspiring lines? Discover and download fresh quotes anytime with our Quotes App!',
    soulFeature1: 'Search thousands of New Year 2027, love, family & wisdom quotes',
    soulFeature2: 'Download new quotes and ready-to-share status cards effortlessly',
    soulFeature3: 'Curated collections in clean design for every mood & occasion',
    soulPlayEyebrow: 'DOWNLOAD SOUL VOICE FREE',
    soulFooterCaption: 'Soul Voice by Innovexa Technologies — tap to download new quotes from Google Play.',
    shareModalTitle: 'Design Your 2027 Card',
    shareModalSubtitle:
      'Pick or add a category, choose a quote, style your card with colors or aesthetic backgrounds, and send it with your name.',
    shareSenderLabel: 'Your Name (Shown as Shared By)',
    shareSenderPlaceholder: 'Enter your name...',
    shareCategoryLabel: 'Choose or Add Category',
    shareCustomCategoryPill: '+ Add Category',
    shareAddCategoryBtn: 'Add',
    shareTailoredForPrefix: 'Tailored for',
    shareCustomCategoryPlaceholder: 'Type e.g. Brother, Sister, Mom, Sir, Boss...',
    shareCustomCategoryEmptyError: 'Please type your custom category name or pick one above.',
    shareModeSuggested: 'Suggested Quotes',
    shareModeCustom: 'Write Your Own Quote',
    shareQuoteLabel: 'Select Quote to Include',
    shareQuotesCountSuffix: 'quotes',
    shareCustomQuoteLabel: 'Your Custom New Year Quote',
    shareCustomQuotePlaceholder: 'Write your heartfelt New Year 2027 quote here...',
    shareCustomQuoteEmptyError: 'Please write your custom quote or switch to Suggested Quotes.',
    shareCardThemeLabel: 'Choose Card Backdrop',
    shareBackdropModeColors: 'Luxury Colors',
    shareBackdropModeImages: 'Aesthetic Images',
    shareLivePreviewLabel: 'Live Card Preview',
    shareNoteLabel: 'Optional Personal Note',
    shareNotePlaceholder: 'Add a short personal wish (optional)...',
    shareGenerateBtn: 'Generate Card & Share Link',
    shareGenerating: 'Creating Card Link...',
    shareReadyTitle: 'Your Personalized Greeting Card Link is Ready',
    shareCopyBtn: 'Copy Link',
    shareCopiedBtn: 'Copied!',
    shareWhatsAppBtn: 'WhatsApp',
    shareNativeBtn: 'Share',
    sharePreviewBtn: 'Test as Recipient',
    shareCloseBtn: 'Close',
    shareCopyrightNote: '© 2027 Innovexa Technologies. All Rights Reserved.',
    footerMadeBy: 'Made by Innovexa Technologies',
    footerCopyright: '© 2027 Innovexa Technologies. All Rights Reserved.',
    dedicatedPrefix: 'Dedicated to',
    dedicatedSuffix: 'for an unforgettable 2027',
  },
  roman: {
    brandTag: '2027 EDITION',
    navWishLabel: 'Greeting Card',
    navExploreLabel: 'Explore Options',
    fireworksBtn: 'Fireworks',
    shareBtn: 'Share Karein',
    changeName: 'Naam Badlein',
    gateBadge: 'NAYE SAAL KA JASHN',
    gateTitle: 'Apna Naam Darj Karein',
    gateSubtitle:
      'Apne naam ke sath naye saal 2027 ka khaas greeting card, quote aur 3D jashn dekhne ke liye naam likhein.',
    gateSharedTeaser:
      'Kisi khaas ne aap ke liye 2027 ka khoobsurat New Year card bheja hai — dekhne ke liye apna naam likhein!',
    gateInputLabel: 'Aap Ka Naam',
    gateInputPlaceholder: 'Maslan: Ali, Ayesha, Danish...',
    gateErrorEmpty: 'Meharbani kar ke pehle apna naam likhein taake aap ka card tayyar ho sake.',
    gateSubmitBtn: 'Mera 2027 Card Kholein',
    gateCopyright: 'Made by Innovexa Technologies  •  © 2027 All Rights Reserved',
    heroBadge: 'NAYE SAAL KA JASHN',
    heroGreetingPrefix: 'Naya Saal 2027 Mubarak Ho,',
    heroGreetingSuffix: '!',
    heroSubtitle:
      'Dua hai ke aane wala saal aap ki zindagi mein sukoon, kamyabi, khushiyan aur yaadgar lamhaat lekar aaye.',
    heroExploreBtn: 'Apna Card & Options Explore Karein',
    heroExploreSharedBtn: 'Bheja Gaya Card Kholein',
    countdownTitle: '2027 SHURU HONE MEIN BAAQI WAQT',
    countdownArrivedTitle: 'NAYA SAAL 2027 MUBARAK!',
    countdownArrivedSubtitle: 'Naye khwabon, roshan subhon aur beshumar kamyabiyon ka aaghaz.',
    days: 'Din',
    hours: 'Ghante',
    minutes: 'Minutes',
    seconds: 'Seconds',
    quoteSectionLabel: 'AAP KA KHAAS 2027 GREETING CARD',
    newQuoteBtn: 'Agla Quote',
    celebrateBtn: 'Fireworks Chalayein',
    downloadCardBtn: 'Card Save Karein',
    sharedByLabel: 'Shared by',
    bestWishesByLabel: 'Best Wishes by',
    personalNoteLabel: 'Khaas Paigham',
    viewsLabel: 'Baar Khola Gaya',
    sendYourOwnBtn: 'Card Bhejein',
    exploreEyebrow: 'MAZEED OPTIONS EXPLORE KAREIN',
    exploreTitle: 'Apna Card Banayein & Surprise Dein',
    exploreSubtitle:
      'Apne pyaron ke liye khaas greeting card design karein ya apne wish link ko khoobsurat heart-shaped QR code mein badlein.',
    shareCardCtaTitle: 'Apna Khaas 2027 Greeting Card Banayein',
    shareCardCtaDesc:
      'Rishta ya custom category chunein, quote select karein ya khud likhein, luxury background image lagayein aur apne naam ke sath share karein.',
    shareFeature1: '6 categories aur smart custom category quote analyzer',
    shareFeature2: '42+ trilingual quotes (English, Roman Urdu, Urdu) ya apna quote',
    shareFeature3: '12 realistic aesthetic images, 5 luxury colors aur PNG download',
    shareCardCtaBtn: 'Card Design & Share Karein',
    qrCardTitlePrefix: 'Apni Wish Bhejein',
    qrCardTitleHighlight: 'Heart-Shaped QR Mein',
    qrCardSubtitle:
      'Aap ka link tayyar hai — ab isay ek heart-shaped QR code mein chhupayein. Jo bhi scan karega us ke phone par aap ki wish khul jayegi!',
    qrFeature1: 'Heart, Star, Circle aur Diamond shapes mein QR codes banayein',
    qrFeature2: 'Apne wish link ko pasandida colors aur design mein decorate karein',
    qrFeature3: 'New Year 2027 status aur greeting cards ke liye behtareen surprise',
    qrPlayEyebrow: 'QR GENIO FREE DOWNLOAD KAREIN',
    qrPlayTitle: 'Google Play Store Par Dekhein',
    qrFooterCaption: 'QR Genio by Innovexa Technologies — Google Play se download karne ke liye tap karein.',
    soulCardTitlePrefix: 'Mazeed Quotes Search Karein',
    soulCardTitleHighlight: 'Soul Voice Se',
    soulCardSubtitle:
      'Agar aap Naye Saal 2027 ke liye mazeed quotes search karna ya naye quotes download karna chahte hain to hamari Quotes App try karein!',
    soulFeature1: 'New Year 2027, pyar, family aur dosti ke hazaron quotes search karein',
    soulFeature2: 'Naye quotes aur status cards asaani se download aur share karein',
    soulFeature3: 'Har mood aur mauqe ke liye khubsurat quotes collections',
    soulPlayEyebrow: 'SOUL VOICE FREE DOWNLOAD KAREIN',
    soulFooterCaption: 'Soul Voice by Innovexa Technologies — naye quotes download karne ke liye Google Play par dekhein.',
    shareModalTitle: 'Apna 2027 Greeting Card Banayein',
    shareModalSubtitle:
      'Category chunein ya khud add karein, quote aur card ka background color ya aesthetic image select kar ke apna naam attach karein.',
    shareSenderLabel: 'Aap Ka Naam (Jo Neeche Show Hoga)',
    shareSenderPlaceholder: 'Apna naam likhein...',
    shareCategoryLabel: 'Category Chunein Ya Khud Add Karein',
    shareCustomCategoryPill: '+ Add Category',
    shareAddCategoryBtn: 'Add Karein',
    shareTailoredForPrefix: 'Khaas quotes baraye',
    shareCustomCategoryPlaceholder: 'Likhein maslan: Brother, Sister, Ammi, Sir, Boss...',
    shareCustomCategoryEmptyError: 'Meharbani kar ke apni category ka naam likhein ya upar se chunein.',
    shareModeSuggested: 'Suggested Quotes',
    shareModeCustom: 'Apna Quote Likhein',
    shareQuoteLabel: 'Quote Select Karein',
    shareQuotesCountSuffix: 'quotes',
    shareCustomQuoteLabel: 'Apna Khaas Quote Likhein',
    shareCustomQuotePlaceholder: 'Yahan apni marzi ka Naya Saal 2027 quote likhein...',
    shareCustomQuoteEmptyError: 'Meharbani kar ke apna quote likhein ya Suggested Quotes select karein.',
    shareCardThemeLabel: 'Card Ka Background Chunein',
    shareBackdropModeColors: 'Luxury Colors',
    shareBackdropModeImages: 'Aesthetic Images',
    shareLivePreviewLabel: 'Live Card Preview',
    shareNoteLabel: 'Chhota Personal Note (Optional)',
    shareNotePlaceholder: 'Koi pyara sa paigham likhein (optional)...',
    shareGenerateBtn: 'Card & Share Link Tayyar Karein',
    shareGenerating: 'Card Link Ban Raha Hai...',
    shareReadyTitle: 'Aap Ka Khaas Greeting Card Link Tayyar Hai',
    shareCopyBtn: 'Link Copy Karein',
    shareCopiedBtn: 'Copy Hogaya!',
    shareWhatsAppBtn: 'WhatsApp',
    shareNativeBtn: 'Share',
    sharePreviewBtn: 'Recipient Ban Kar Test Karein',
    shareCloseBtn: 'Band Karein',
    shareCopyrightNote: '© 2027 Innovexa Technologies. All Rights Reserved.',
    footerMadeBy: 'Made by Innovexa Technologies',
    footerCopyright: '© 2027 Innovexa Technologies. Tamam Huqooq Mehfooz Hain.',
    dedicatedPrefix: 'Khaas taur par',
    dedicatedSuffix: 'ke liye ek yaadgar 2027 ki dua',
  },
  ur: {
    brandTag: 'ایڈیشن 2027',
    navWishLabel: 'گریٹنگ کارڈ',
    navExploreLabel: 'مزید آپشنز',
    fireworksBtn: 'آتش بازی',
    shareBtn: 'شیئر کریں',
    changeName: 'نام بدلیں',
    gateBadge: 'نئے سال کا شاندار جشن',
    gateTitle: 'اپنا نام درج کریں',
    gateSubtitle:
      'اپنے نام کے ساتھ نئے سال 2027 کا خوبصورت گریٹنگ کارڈ، قول اور تھری ڈی جشن دیکھنے کے لیے نام لکھیں۔',
    gateSharedTeaser:
      'کسی خاص نے آپ کے لیے نئے سال 2027 کا خوبصورت کارڈ بھیجا ہے — دیکھنے کے لیے اپنا نام لکھیں!',
    gateInputLabel: 'آپ کا نام',
    gateInputPlaceholder: 'مثال: علی، عائشہ، دانش...',
    gateErrorEmpty: 'براہِ کرم پہلے اپنا نام درج کریں تاکہ آپ کا کارڈ تیار کیا جا سکے۔',
    gateSubmitBtn: 'میرا 2027 کارڈ کھولیں',
    gateCopyright: 'تیار کردہ: Innovexa Technologies  •  © 2027 جملہ حقوق محفوظ ہیں',
    heroBadge: 'نئے سال کا شاندار جشن',
    heroGreetingPrefix: 'نیا سال 2027 مبارک ہو،',
    heroGreetingSuffix: '!',
    heroSubtitle:
      'دعا ہے کہ آنے والا سال آپ کی زندگی میں سکون، ترقی، خوشیاں اور یادگار لمحات لے کر آئے۔',
    heroExploreBtn: 'اپنا کارڈ اور آپشنز دیکھیں',
    heroExploreSharedBtn: 'بھیجا گیا کارڈ کھولیں',
    countdownTitle: 'سال 2027 کے آغاز میں باقی وقت',
    countdownArrivedTitle: 'نیا سال 2027 مبارک!',
    countdownArrivedSubtitle: 'نئے خوابوں، سنہری صبحوں اور بے شمار کامیابیوں کا آغاز۔',
    days: 'دن',
    hours: 'گھنٹے',
    minutes: 'منٹ',
    seconds: 'سیکنڈ',
    quoteSectionLabel: 'آپ کا خاص 2027 گریٹنگ کارڈ',
    newQuoteBtn: 'نیا قول دیکھیں',
    celebrateBtn: 'آتش بازی چلائیں',
    downloadCardBtn: 'کارڈ محفوظ کریں',
    sharedByLabel: 'شیئر کردہ از',
    bestWishesByLabel: 'نیک تمنائیں از',
    personalNoteLabel: 'خاص پیغام',
    viewsLabel: 'مرتبہ کھولا گیا',
    sendYourOwnBtn: 'کارڈ بھیجیں',
    exploreEyebrow: 'مزید آپشنز دیکھیں',
    exploreTitle: 'اپنا کارڈ بنائیں اور سرپرائز دیں',
    exploreSubtitle:
      'اپنوں کے لیے خوبصورت گریٹنگ کارڈ ڈیزائن کریں یا اپنے مبارکبادی لنک کو دل کی شکل کے کیو آر کوڈ میں تبدیل کریں۔',
    shareCardCtaTitle: 'اپنا خاص 2027 گریٹنگ کارڈ بنائیں',
    shareCardCtaDesc:
      'اپنی مرضی کی کیٹگری شامل کریں، خوبصورت قول منتخب کریں یا خود لکھیں، ایستھیٹک بیک گراؤنڈ امیج لگائیں اور اپنے نام کے ساتھ شیئر کریں۔',
    shareFeature1: '6 بنیادی کیٹگریز اور اسمارٹ کسٹم کیٹگری تجزیہ',
    shareFeature2: '42 سے زائد اقوال (انگریزی، رومن اردو، اردو) یا ذاتی قول',
    shareFeature3: '12 ریئلسٹک تصاویر، 5 شاہی رنگ اور پی این جی ڈاؤن لوڈ',
    shareCardCtaBtn: 'کارڈ ڈیزائن اور شیئر کریں',
    qrCardTitlePrefix: 'اپنی دعا بھیجیں',
    qrCardTitleHighlight: 'دل کی شکل کے QR میں',
    qrCardSubtitle:
      'آپ کا لنک تیار ہے — اب اسے دل کی شکل کے کیو آر کوڈ میں چھپائیں۔ جو بھی اسکین کرے گا اس کے فون پر آپ کی مبارکباد کھل جائے گی!',
    qrFeature1: 'دل، ستارہ، دائرہ اور ڈائمنڈ کی شکل میں QR کوڈز بنائیں',
    qrFeature2: 'اپنے لنک کو پسندیدہ رنگوں اور ڈیزائن کے ساتھ سجائیں',
    qrFeature3: 'نئے سال 2027 کے اسٹیٹس اور گریٹنگ کارڈز کے لیے بہترین تحفہ',
    qrPlayEyebrow: 'QR GENIO مفت ڈاؤن لوڈ کریں',
    qrPlayTitle: 'گوگل پلے اسٹور پر دیکھیں',
    qrFooterCaption: 'QR Genio از Innovexa Technologies — گوگل پلے سے ڈاؤن لوڈ کرنے کے لیے ٹیپ کریں۔',
    soulCardTitlePrefix: 'مزید اقوال تلاش کریں',
    soulCardTitleHighlight: 'Soul Voice کے ساتھ',
    soulCardSubtitle:
      'اگر آپ نئے سال 2027 کے لیے مزید خوبصورت اقوال تلاش کرنا یا نئے کوٹس ڈاؤن لوڈ کرنا چاہتے ہیں تو ہماری کوٹس ایپ استعمال کریں!',
    soulFeature1: 'نئے سال 2027، محبت، فیملی اور دوستی کے ہزاروں اقوال سرچ کریں',
    soulFeature2: 'نئے کوٹس اور خوبصورت اسٹیٹس کارڈز آسانی سے ڈاؤن لوڈ کریں',
    soulFeature3: 'ہر موقع اور احساس کے لیے خاص اقوال کا شاندار مجموعہ',
    soulPlayEyebrow: 'SOUL VOICE مفت ڈاؤن لوڈ کریں',
    soulFooterCaption: 'Soul Voice از Innovexa Technologies — نئے اقوال ڈاؤن لوڈ کرنے کے لیے گوگل پلے پر دیکھیں۔',
    shareModalTitle: 'اپنا 2027 گریٹنگ کارڈ بنائیں',
    shareModalSubtitle:
      'کیٹگری چنیں یا خود لکھیں، قول اور کارڈ کا بیک گراؤنڈ رنگ یا خوبصورت تصویر منتخب کر کے اپنا نام شامل کریں۔',
    shareSenderLabel: 'آپ کا نام (جو نیچے شو ہوگا)',
    shareSenderPlaceholder: 'اپنا نام لکھیں...',
    shareCategoryLabel: 'کیٹگری منتخب کریں یا خود شامل کریں',
    shareCustomCategoryPill: '+ نئی کیٹگری',
    shareAddCategoryBtn: 'شامل کریں',
    shareTailoredForPrefix: 'خاص اقوال برائے',
    shareCustomCategoryPlaceholder: 'لکھیں مثال: Brother، بھائی، بہن، امی، استاد...',
    shareCustomCategoryEmptyError: 'براہِ کرم اپنی کیٹگری کا نام لکھیں یا اوپر سے منتخب کریں۔',
    shareModeSuggested: 'تجویز کردہ اقوال',
    shareModeCustom: 'اپنا قول لکھیں',
    shareQuoteLabel: 'شامل کرنے کے لیے قول منتخب کریں',
    shareQuotesCountSuffix: 'اقوال',
    shareCustomQuoteLabel: 'آپ کا اپنا خاص قول',
    shareCustomQuotePlaceholder: 'یہاں نئے سال 2027 کے لیے اپنا خوبصورت قول یا دعا لکھیں...',
    shareCustomQuoteEmptyError: 'براہِ کرم اپنا قول لکھیں یا تجویز کردہ اقوال میں سے منتخب کریں۔',
    shareCardThemeLabel: 'کارڈ کا بیک گراؤنڈ منتخب کریں',
    shareBackdropModeColors: 'شاندار رنگ',
    shareBackdropModeImages: 'ایستھیٹک تصاویر',
    shareLivePreviewLabel: 'کارڈ کا لائیو پریویو',
    shareNoteLabel: 'ذاتی پیغام (اختیاری)',
    shareNotePlaceholder: 'کوئی مختصر دعا یا پیغام لکھیں (اختیاری)...',
    shareGenerateBtn: 'کارڈ اور شیئر لنک تیار کریں',
    shareGenerating: 'کارڈ لنک بن رہا ہے...',
    shareReadyTitle: 'آپ کا خاص گریٹنگ کارڈ لنک تیار ہے',
    shareCopyBtn: 'لنک کاپی کریں',
    shareCopiedBtn: 'کاپی ہوگیا!',
    shareWhatsAppBtn: 'واٹس ایپ',
    shareNativeBtn: 'شیئر',
    sharePreviewBtn: 'دوست کے طور پر ٹیسٹ کریں',
    shareCloseBtn: 'بند کریں',
    shareCopyrightNote: '© 2027 Innovexa Technologies۔ جملہ حقوق محفوظ ہیں۔',
    footerMadeBy: 'تیار کردہ: Innovexa Technologies',
    footerCopyright: '© 2027 Innovexa Technologies۔ جملہ حقوق محفوظ ہیں۔',
    dedicatedPrefix: 'خاص طور پر',
    dedicatedSuffix: 'کے لیے سال 2027 کی نیک دعائیں',
  },
};
