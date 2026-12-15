import { fileStorage } from "../../../db/schema.js";
import { utcNow, uuid } from "../../../shared/utils.js";
import type { DbClient } from "../../drizzle/client.js";
import { Readable } from "stream";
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

export const makeFileService = (deps: {
  db: DbClient;
  storageService: IStorageService;
}): IFileService => {
  const { db, storageService } = deps;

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
          updatedAt: new Date(now),
        });
      } catch (err) {
        await storageService.delete(key);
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
      const [file] = await db
        .select({ key: fileStorage.key })
        .from(fileStorage)
        .where(eq(fileStorage.id, id))
        .limit(1);

      if (!file) return null;
      return storageService.read(file.key);
    },
  };
};
