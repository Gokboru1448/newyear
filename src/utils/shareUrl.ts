import { CARD_IMAGES, CARD_THEMES, NEW_YEAR_QUOTES, QUOTE_CATEGORIES } from '../../shared/quotes.js';
import type {
  CardImageId,
  CardThemeId,
  CreateShareResponse,
  GetShareResponse,
  Language,
  QuoteCategoryId,
  SharePayload,
  ShareRecord,
} from '../../shared/types.js';

export interface IncomingShareData {
  id?: string;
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
  views?: number;
}

interface CompactToken {
  s: string;
  q: number;
  l: Language;
  c?: QuoteCategoryId;
  cc?: string;
  cci?: number;
  cq?: string;
  m?: string;
  ct?: CardThemeId;
  ci?: CardImageId;
}

function encodeBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(token: string): string | null {
  try {
    const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function sanitizeParam(raw: string | null | undefined, maxLen: number): string {
  if (!raw) return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeLanguage(raw: unknown): Language {
  if (raw === 'ur' || raw === 'roman') return raw;
  return 'en';
}

function normalizeCategoryId(raw: unknown): QuoteCategoryId | undefined {
  if (typeof raw !== 'string') return undefined;
  return QUOTE_CATEGORIES.some((c) => c.id === raw) ? (raw as QuoteCategoryId) : undefined;
}

function normalizeCardTheme(raw: unknown): CardThemeId | undefined {
  if (typeof raw !== 'string') return undefined;
  return CARD_THEMES.some((t) => t.id === raw) ? (raw as CardThemeId) : undefined;
}

function normalizeCardImage(raw: unknown): CardImageId | undefined {
  if (typeof raw !== 'string') return undefined;
  return CARD_IMAGES.some((img) => img.id === raw) ? (raw as CardImageId) : undefined;
}

function normalizeQuoteId(raw: unknown): number {
  const num = Number(raw);
  if (Number.isInteger(num) && NEW_YEAR_QUOTES.some((q) => q.id === num)) {
    return num;
  }
  return NEW_YEAR_QUOTES[0].id;
}

function normalizeCustomQuoteIdx(raw: unknown): number | undefined {
  if (raw === undefined || raw === null) return undefined;
  const num = Number(raw);
  if (Number.isInteger(num) && num >= 0 && num < 7) {
    return num;
  }
  return undefined;
}

export function buildFallbackToken(payload: SharePayload): string {
  const token: CompactToken = {
    s: payload.senderName.trim().slice(0, 50),
    q: normalizeQuoteId(payload.quoteId),
    l: payload.language,
  };
  if (payload.categoryId) token.c = payload.categoryId;
  if (payload.customCategory?.trim()) {
    token.cc = payload.customCategory.trim().slice(0, 32);
    if (typeof payload.customCategoryQuoteIndex === 'number') {
      token.cci = payload.customCategoryQuoteIndex;
    }
  }
  if (payload.customQuote?.trim()) token.cq = payload.customQuote.trim().slice(0, 360);
  if (payload.customMessage?.trim()) token.m = payload.customMessage.trim().slice(0, 220);
  if (payload.cardTheme) token.ct = payload.cardTheme;
  if (payload.cardImage) token.ci = payload.cardImage;
  return encodeBase64Url(JSON.stringify(token));
}

export function parseShareFromLocation(search: string): {
  shareId: string | null;
  fallback: IncomingShareData | null;
} {
  const params = new URLSearchParams(search);
  const shareIdRaw = params.get('s');
  const shareId = shareIdRaw && /^[a-f0-9]{8}$/i.test(shareIdRaw) ? shareIdRaw.toLowerCase() : null;

  const encoded = params.get('d');
  if (encoded) {
    const decodedJson = decodeBase64Url(encoded);
    if (decodedJson) {
      try {
        const parsed = JSON.parse(decodedJson) as Partial<CompactToken>;
        const sender = sanitizeParam(parsed.s, 50);
        if (sender) {
          return {
            shareId,
            fallback: {
              id: shareId ?? undefined,
              senderName: sender,
              quoteId: normalizeQuoteId(parsed.q),
              categoryId: normalizeCategoryId(parsed.c),
              customCategory: sanitizeParam(parsed.cc, 32) || undefined,
              customCategoryQuoteIndex: normalizeCustomQuoteIdx(parsed.cci),
              customQuote: sanitizeParam(parsed.cq, 360) || undefined,
              customMessage: sanitizeParam(parsed.m, 220) || undefined,
              cardTheme: normalizeCardTheme(parsed.ct),
              cardImage: normalizeCardImage(parsed.ci),
              language: normalizeLanguage(parsed.l),
            },
          };
        }
      } catch {
        // Ignore malformed token and continue
      }
    }
  }

  const byParam = sanitizeParam(params.get('by') ?? params.get('from'), 50);
  if (byParam) {
    return {
      shareId,
      fallback: {
        id: shareId ?? undefined,
        senderName: byParam,
        quoteId: normalizeQuoteId(params.get('q')),
        categoryId: normalizeCategoryId(params.get('cat')),
        customCategory: sanitizeParam(params.get('cc'), 32) || undefined,
        customCategoryQuoteIndex: normalizeCustomQuoteIdx(params.get('cci')),
        customQuote: sanitizeParam(params.get('cq'), 360) || undefined,
        customMessage: sanitizeParam(params.get('note'), 220) || undefined,
        cardTheme: normalizeCardTheme(params.get('theme')),
        cardImage: normalizeCardImage(params.get('img')),
        language: normalizeLanguage(params.get('lang')),
      },
    };
  }

  return { shareId, fallback: null };
}

let apiAvailableHint: boolean | null = null;

export async function createShareLink(payload: SharePayload): Promise<{
  url: string;
  record: ShareRecord | null;
}> {
  const fallbackToken = buildFallbackToken(payload);
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';

  if (apiAvailableHint === false) {
    url.searchParams.set('d', fallbackToken);
    return { url: url.toString(), record: null };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 1400);

  try {
    const response = await fetch('/api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (response.ok) {
      apiAvailableHint = true;
      const data = (await response.json()) as CreateShareResponse;
      if (data.ok && data.share) {
        url.searchParams.set('s', data.share.id);
        url.searchParams.set('d', fallbackToken);
        return { url: url.toString(), record: data.share };
      }
    } else if (response.status === 404 || response.status === 405) {
      apiAvailableHint = false;
    }
  } catch {
    // Graceful instant static fallback when Node API is unavailable
  } finally {
    window.clearTimeout(timeoutId);
  }

  url.searchParams.set('d', fallbackToken);
  return { url: url.toString(), record: null };
}

export async function fetchShareRecord(shareId: string): Promise<IncomingShareData | null> {
  if (apiAvailableHint === false) return null;
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 1400);
  try {
    const response = await fetch(`/api/shares/${encodeURIComponent(shareId)}`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      if (response.status === 404 || response.status === 405) {
        apiAvailableHint = false;
      }
      return null;
    }
    apiAvailableHint = true;
    const data = (await response.json()) as GetShareResponse;
    if (!data.ok || !data.share) return null;
    return {
      id: data.share.id,
      senderName: data.share.senderName,
      quoteId: normalizeQuoteId(data.share.quoteId),
      categoryId: normalizeCategoryId(data.share.categoryId),
      customCategory: data.share.customCategory,
      customCategoryQuoteIndex: normalizeCustomQuoteIdx(data.share.customCategoryQuoteIndex),
      customQuote: data.share.customQuote,
      customMessage: data.share.customMessage,
      cardTheme: normalizeCardTheme(data.share.cardTheme),
      cardImage: normalizeCardImage(data.share.cardImage),
      language: normalizeLanguage(data.share.language),
      views: data.share.views,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
