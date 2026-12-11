import path from "node:path";
import { fileStorage } from "../../../db/schema.js";
import { uuid } from "../../../shared/utils.js";
import type { DbClient } from "../../drizzle/client.js";
import { pipeline } from "node:stream/promises";
import { Readable, Transform } from "node:stream";
import fs from "node:fs";
import { eq } from "drizzle-orm";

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
  getInfo(id: string): Promise<FileInfo | null>;
  getStream(id: string): Promise<Readable | null>;
}

export const makeFileService =
  (rootDir: string) =>
  async (deps: { db: DbClient }): Promise<IFileService> => {
    const { db } = deps;

    await fs.promises.mkdir(rootDir, { recursive: true });

    const findFile = async (id: string) => {
      const [file] = await db
        .select()
        .from(fileStorage)
        .where(eq(fileStorage.id, id))
        .limit(1);

      return file ?? null;
    };

    return {
      save: async (opts) => {
        const id = uuid();
        const filePath = path.join(rootDir, id);
        const contentType = opts.contentType ?? "application/octet-stream";
        let size = 0;

        try {
          await pipeline(
            opts.stream,
            new Transform({
              transform(chunk, _, callback) {
                size += chunk.length;
                callback(null, chunk);
              },
            }),
            fs.createWriteStream(filePath),
          );

          await db.insert(fileStorage).values({
            id,
            filename: opts.filename,
            path: filePath,
            size,
            contentType,
          });
        } catch (err) {
          await fs.promises.rm(filePath, { force: true });
          throw err;
        }

        return {
          id,
          filename: opts.filename,
          size,
          contentType,
        };
      },
      getInfo: async (id) => {
        return await findFile(id);
      },
      getStream: async (id) => {
        const file = await findFile(id);
        if (!file) return null;
        return fs.createReadStream(file.path);
      },
    };
  };
