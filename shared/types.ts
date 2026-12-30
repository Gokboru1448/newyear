export type Language = 'en' | 'roman' | 'ur';

export type QuoteCategoryId =
  | 'general'
  | 'family'
  | 'friends'
  | 'bestfriend'
  | 'wife'
  | 'husband';

export type CardThemeId =
  | 'royal-gold'
  | 'rose-velvet'
  | 'aurora-emerald'
  | 'festive-ruby'
  | 'moonlight-pearl';

export type CardImageId =
  | 'midnight-fireworks'
  | 'golden-lanterns'
  | 'velvet-roses'
  | 'celestial-aurora'
  | 'liquid-gold'
  | 'candlelight-spark'
  | 'moonlit-ocean'
  | 'champagne-silk'
  | 'city-bokeh'
  | 'starlit-dunes'
  | 'winter-lights'
  | 'night-blossoms';

export interface TrilingualText {
  en: string;
  roman: string;
  ur: string;
}

export interface QuoteCategoryMeta {
  id: QuoteCategoryId;
  label: TrilingualText;
}

export interface CardThemeMeta {
  id: CardThemeId;
  label: TrilingualText;
  accentHex: string;
  secondaryHex: string;
  bgGradient: [string, string, string];
}

export interface CardImageMeta {
  id: CardImageId;
  label: TrilingualText;
  src: string;
  thumbSrc: string;
  accentHex: string;
  secondaryHex: string;
}

export interface NewYearQuote {
  id: number;
  categoryId: QuoteCategoryId;
  category: TrilingualText;
  quote: TrilingualText;
}

export interface SharePayload {
  senderName: string;
  quoteId: number;
  categoryId?: QuoteCategoryId;
  customCategory?: string;
  customCategoryQuoteIndex?: number;
  customQuote?: string;
  customMessage?: string;
  cardTheme?: CardThemeId;
  cardImage?: CardImageId;
  language: Language;
}

export interface ShareRecord extends SharePayload {
  id: string;
  createdAt: string;
  views: number;
}

export interface CreateShareResponse {
  ok: true;
  share: ShareRecord;
}

export interface GetShareResponse {
  ok: true;
  share: ShareRecord;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
}
