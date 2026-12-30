import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { SharePayload, ShareRecord } from '../shared/types.js';

export interface ShareStore {
  create(payload: SharePayload): Promise<ShareRecord>;
  findAndIncrementView(id: string): Promise<ShareRecord | null>;
}

interface StoredSchema {
  shares: Record<string, ShareRecord>;
}

export class JsonFileShareStore implements ShareStore {
  private readonly filePath: string;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(dataDir: string) {
    this.filePath = path.join(dataDir, 'shares.json');
  }

  private async readAll(): Promise<StoredSchema> {
    try {
      const raw = await fs.readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoredSchema>;
      if (parsed && typeof parsed === 'object' && parsed.shares && typeof parsed.shares === 'object') {
        return { shares: parsed.shares };
      }
      return { shares: {} };
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code === 'ENOENT') {
        return { shares: {} };
      }
      return { shares: {} };
    }
  }

  private async writeAll(data: StoredSchema): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    const serialized = JSON.stringify(data, null, 2);
    const tempPath = `${this.filePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tempPath, serialized, 'utf8');

    for (let attempt = 0; attempt < 4; attempt += 1) {
      try {
        await fs.rename(tempPath, this.filePath);
        return;
      } catch (err) {
        const code = (err as NodeJS.ErrnoException).code;
        if (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES') {
          await new Promise((r) => setTimeout(r, 20 * (attempt + 1)));
          continue;
        }
        throw err;
      }
    }

    // Windows Defender fallback if rename target stays briefly locked
    await fs.writeFile(this.filePath, serialized, 'utf8');
    await fs.rm(tempPath, { force: true }).catch(() => undefined);
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const result = this.writeQueue.then(task, task);
    this.writeQueue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  create(payload: SharePayload): Promise<ShareRecord> {
    return this.enqueue(async () => {
      const db = await this.readAll();
      const id = crypto.randomBytes(4).toString('hex');
      const record: ShareRecord = {
        id,
        senderName: payload.senderName,
        quoteId: payload.quoteId,
        categoryId: payload.categoryId,
        customCategory: payload.customCategory,
        customCategoryQuoteIndex: payload.customCategoryQuoteIndex,
        customQuote: payload.customQuote,
        customMessage: payload.customMessage,
        cardTheme: payload.cardTheme,
        cardImage: payload.cardImage,
        language: payload.language,
        createdAt: new Date().toISOString(),
        views: 0,
      };
      db.shares[id] = record;
      await this.writeAll(db);
      return record;
    });
  }

  findAndIncrementView(id: string): Promise<ShareRecord | null> {
    return this.enqueue(async () => {
      const db = await this.readAll();
      const existing = db.shares[id];
      if (!existing) {
        return null;
      }
      const updated: ShareRecord = {
        ...existing,
        views: existing.views + 1,
      };
      db.shares[id] = updated;
      await this.writeAll(db);
      return updated;
    });
  }
}
