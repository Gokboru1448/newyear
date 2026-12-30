import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { CARD_IMAGES, CARD_THEMES, NEW_YEAR_QUOTES, QUOTE_CATEGORIES } from '../shared/quotes.js';
import type {
  ApiErrorResponse,
  CardImageId,
  CardThemeId,
  CreateShareResponse,
  GetShareResponse,
  Language,
  QuoteCategoryId,
  SharePayload,
} from '../shared/types.js';
import { JsonFileShareStore } from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveProjectRoot(startDir: string): string {
  let current = startDir;
  for (let i = 0; i < 4; i += 1) {
    if (fs.existsSync(path.join(current, 'package.json'))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return process.cwd();
}

const PROJECT_ROOT = resolveProjectRoot(__dirname);
const DATA_DIR = path.join(PROJECT_ROOT, 'data');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');

const PORT = Number(process.env.PORT ?? 3000);
const shareStore = new JsonFileShareStore(DATA_DIR);

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '24kb' }));

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function parseLanguage(value: unknown): Language {
  if (value === 'ur' || value === 'roman') return value;
  return 'en';
}

function parseCategoryId(value: unknown): QuoteCategoryId | undefined {
  if (typeof value !== 'string') return undefined;
  return QUOTE_CATEGORIES.some((c) => c.id === value) ? (value as QuoteCategoryId) : undefined;
}

function parseCardTheme(value: unknown): CardThemeId | undefined {
  if (typeof value !== 'string') return undefined;
  return CARD_THEMES.some((t) => t.id === value) ? (value as CardThemeId) : undefined;
}

function parseCardImage(value: unknown): CardImageId | undefined {
  if (typeof value !== 'string') return undefined;
  return CARD_IMAGES.some((img) => img.id === value) ? (value as CardImageId) : undefined;
}

function parseQuoteId(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (Number.isInteger(num) && NEW_YEAR_QUOTES.some((q) => q.id === num)) {
    return num;
  }
  return NEW_YEAR_QUOTES[0].id;
}

function parseCustomCategoryQuoteIndex(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  const num = typeof value === 'number' ? value : Number(value);
  if (Number.isInteger(num) && num >= 0 && num < 7) {
    return num;
  }
  return undefined;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'happy-new-year-2027', timestamp: new Date().toISOString() });
});

app.post('/api/shares', async (req, res) => {
  try {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const senderName = sanitizeText(body.senderName, 50);
    if (!senderName) {
      const errBody: ApiErrorResponse = { ok: false, error: 'Sender name is required.' };
      res.status(400).json(errBody);
      return;
    }

    const customCategory = sanitizeText(body.customCategory, 32);
    const customQuote = sanitizeText(body.customQuote, 360);
    const customMessage = sanitizeText(body.customMessage, 220);

    const payload: SharePayload = {
      senderName,
      quoteId: parseQuoteId(body.quoteId),
      categoryId: parseCategoryId(body.categoryId),
      customCategory: customCategory || undefined,
      customCategoryQuoteIndex: customCategory
        ? parseCustomCategoryQuoteIndex(body.customCategoryQuoteIndex)
        : undefined,
      customQuote: customQuote || undefined,
      customMessage: customMessage || undefined,
      cardTheme: parseCardTheme(body.cardTheme),
      cardImage: parseCardImage(body.cardImage),
      language: parseLanguage(body.language),
    };

    const share = await shareStore.create(payload);
    const responseBody: CreateShareResponse = { ok: true, share };
    res.status(201).json(responseBody);
  } catch (error) {
    console.error('Failed to create share record:', error);
    const errBody: ApiErrorResponse = { ok: false, error: 'Unable to save share link right now.' };
    res.status(500).json(errBody);
  }
});

app.get('/api/shares/:id', async (req, res) => {
  try {
    const rawId = req.params.id ?? '';
    if (!/^[a-f0-9]{8}$/i.test(rawId)) {
      const errBody: ApiErrorResponse = { ok: false, error: 'Invalid share identifier.' };
      res.status(400).json(errBody);
      return;
    }

    const share = await shareStore.findAndIncrementView(rawId.toLowerCase());
    if (!share) {
      const errBody: ApiErrorResponse = { ok: false, error: 'Share link was not found.' };
      res.status(404).json(errBody);
      return;
    }

    const responseBody: GetShareResponse = { ok: true, share };
    res.json(responseBody);
  } catch (error) {
    console.error('Failed to read share record:', error);
    const errBody: ApiErrorResponse = { ok: false, error: 'Unable to load shared wish.' };
    res.status(500).json(errBody);
  }
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) {
      next();
      return;
    }
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Happy New Year 2027 Node.js server listening on http://localhost:${PORT}`);
});
