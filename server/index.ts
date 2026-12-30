import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { NEW_YEAR_QUOTES } from '../shared/quotes.js';
import type {
  ApiErrorResponse,
  CreateShareResponse,
  GetShareResponse,
  Language,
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
app.use(express.json({ limit: '16kb' }));

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function parseLanguage(value: unknown): Language {
  return value === 'ur' ? 'ur' : 'en';
}

function parseQuoteId(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (Number.isInteger(num) && NEW_YEAR_QUOTES.some((q) => q.id === num)) {
    return num;
  }
  return NEW_YEAR_QUOTES[0].id;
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

    const customMessage = sanitizeText(body.customMessage, 220);
    const payload: SharePayload = {
      senderName,
      quoteId: parseQuoteId(body.quoteId),
      customMessage: customMessage || undefined,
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
