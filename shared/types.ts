export type Language = 'en' | 'ur';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface NewYearQuote {
  id: number;
  category: BilingualText;
  quote: BilingualText;
}

export interface SharePayload {
  senderName: string;
  quoteId: number;
  customMessage?: string;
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
