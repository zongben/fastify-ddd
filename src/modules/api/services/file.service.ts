import { fileStorage } from "../../../db/schema.js";
import { utcNow, uuid } from "../../../shared/utils.js";
import type { DbClient } from "../../drizzle/client.js";
import { Readable } from "stream";
import { eq } from "drizzle-orm";
import type { IStorageService } from "./storage.service.js";
import type { FastifyBaseLogger } from "fastify";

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
  delete(id: string): Promise<void>;
}

export const makeFileService = (deps: {
  db: DbClient;
  log: FastifyBaseLogger;
  storageService: IStorageService;
}): IFileService => {
  const { db, storageService, log } = deps;

  const findFileById = async (id: string) => {
    const [file] = await db
      .select()
      .from(fileStorage)
      .where(eq(fileStorage.id, id))
      .limit(1);
    return file;
  };

  return {
    save: async (opts) => {
      const { filename, stream } = opts;
      const id = uuid();
      const key = id;
      const contentType = opts.contentType ?? "application/octet-stream";
      let size: number;
      const now = utcNow();

      try {
        size = await storageService.save(stream, key);
        await db.insert(fileStorage).values({
          id,
          filename,
          key,
          size,
          contentType,
          createdAt: new Date(now),
        });
      } catch (err) {
        try {
          await storageService.delete(key);
        } catch (deleteErr) {
          log.error(
            { err: deleteErr, key },
            "Failed to delete file from storage after DB insert failure",
          );
        }
        throw err;
      }

      return {
        id,
        filename,
        size,
        contentType,
      };
    },
    read: async (id) => {
      const file = await findFileById(id);
      if (!file) return null;

      return storageService.read(file.key);
    },
    delete: async (id) => {
      const file = await findFileById(id);
      if (!file) return;

      await db.delete(fileStorage).where(eq(fileStorage.id, id));
      try {
        await storageService.delete(file.key);
      } catch (err) {
        log.error(
          {
            err,
            key: file.key,
          },
          "Failed to delete file from storage after DB delete",
        );
      }
    },
  };
};
