import { NEW_YEAR_QUOTES } from '../../shared/quotes.js';
import type {
  CreateShareResponse,
  GetShareResponse,
  Language,
  SharePayload,
  ShareRecord,
} from '../../shared/types.js';

export interface IncomingShareData {
  id?: string;
  senderName: string;
  quoteId: number;
  customMessage?: string;
  language: Language;
  views?: number;
}

interface CompactToken {
  s: string;
  q: number;
  l: Language;
  m?: string;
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

function sanitizeParam(raw: string | null, maxLen: number): string {
  if (!raw) return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeQuoteId(raw: unknown): number {
  const num = Number(raw);
  if (Number.isInteger(num) && NEW_YEAR_QUOTES.some((q) => q.id === num)) {
    return num;
  }
  return NEW_YEAR_QUOTES[0].id;
}

export function buildFallbackToken(payload: SharePayload): string {
  const token: CompactToken = {
    s: payload.senderName.trim().slice(0, 50),
    q: normalizeQuoteId(payload.quoteId),
    l: payload.language,
  };
  if (payload.customMessage?.trim()) {
    token.m = payload.customMessage.trim().slice(0, 220);
  }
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
        const sender = sanitizeParam(parsed.s ?? null, 50);
        if (sender) {
          return {
            shareId,
            fallback: {
              id: shareId ?? undefined,
              senderName: sender,
              quoteId: normalizeQuoteId(parsed.q),
              customMessage: sanitizeParam(parsed.m ?? null, 220) || undefined,
              language: parsed.l === 'ur' ? 'ur' : 'en',
            },
          };
        }
      } catch {
        // Ignore malformed token and continue to plain query param fallback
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
        customMessage: sanitizeParam(params.get('note'), 220) || undefined,
        language: params.get('lang') === 'ur' ? 'ur' : 'en',
      },
    };
  }

  return { shareId, fallback: null };
}

export async function createShareLink(payload: SharePayload): Promise<{
  url: string;
  record: ShareRecord | null;
}> {
  const fallbackToken = buildFallbackToken(payload);
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';

  try {
    const response = await fetch('/api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = (await response.json()) as CreateShareResponse;
      if (data.ok && data.share) {
        url.searchParams.set('s', data.share.id);
        url.searchParams.set('d', fallbackToken);
        return { url: url.toString(), record: data.share };
      }
    }
  } catch {
    // Graceful static fallback when Node API is unavailable
  }

  url.searchParams.set('d', fallbackToken);
  return { url: url.toString(), record: null };
}

export async function fetchShareRecord(shareId: string): Promise<IncomingShareData | null> {
  try {
    const response = await fetch(`/api/shares/${encodeURIComponent(shareId)}`);
    if (!response.ok) return null;
    const data = (await response.json()) as GetShareResponse;
    if (!data.ok || !data.share) return null;
    return {
      id: data.share.id,
      senderName: data.share.senderName,
      quoteId: normalizeQuoteId(data.share.quoteId),
      customMessage: data.share.customMessage,
      language: data.share.language,
      views: data.share.views,
    };
  } catch {
    return null;
  }
}
