import path from "node:path";
import { fileStorage } from "../../../db/schema.js";
import { uuid } from "../../../shared/utils.js";
import type { DbClient } from "../../drizzle/client.js";
import { Readable } from "node:stream";
import fs from "node:fs";
import { eq } from "drizzle-orm";
import type { IStorageService } from "./storage.service.js";

export interface FileInfo {
  id: string;
  filename: string;
  contentType: string;
  size: number;
}

export interface SaveFileOptions {
  stream: Readable;
  filename: string;
  contentType?: string;
}

export interface IFileService {
  save(options: SaveFileOptions): Promise<FileInfo>;
  read(id: string): Promise<Readable | null>;
}

export const makeFileService =
  (rootDir: string) =>
  async (deps: {
    db: DbClient;
    storageService: IStorageService;
  }): Promise<IFileService> => {
    const { db, storageService } = deps;

    await fs.promises.mkdir(rootDir, { recursive: true });

    return {
      save: async (opts) => {
        const id = uuid();
        const filePath = path.join(rootDir, id);
        const contentType = opts.contentType ?? "application/octet-stream";
        let size: number;

        try {
          size = await storageService.save(opts.stream, filePath);
          await db.insert(fileStorage).values({
            id,
            filename: opts.filename,
            path: filePath,
            size,
            contentType,
          });
        } catch (err) {
          await storageService.delete(filePath);
          throw err;
        }

        return {
          id,
          filename: opts.filename,
          size,
          contentType,
        };
      },
      read: async (id) => {
        const [file] = await db
          .select({ path: fileStorage.path })
          .from(fileStorage)
          .where(eq(fileStorage.id, id))
          .limit(1);

        if (!file) return null;
        return storageService.read(file.path);
      },
    };
  };
