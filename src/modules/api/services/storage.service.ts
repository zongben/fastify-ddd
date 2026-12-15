import { Transform, type Readable } from "stream";
import { pipeline } from "stream/promises";
import fs from "fs";

export interface IStorageService {
  save(stream: Readable, path: string): Promise<number>;
  read(path: string): Readable;
  delete(path: string): Promise<void>;
}

export const makeLocalStorageService = async (): Promise<IStorageService> => {
  return {
    save: async (stream, path) => {
      let size = 0;
      await pipeline(
        stream,
        new Transform({
          transform(chunk, _, callback) {
            size += chunk.length;
            callback(null, chunk);
          },
        }),
        fs.createWriteStream(path),
      );
      return size;
    },
    read: (path) => {
      return fs.createReadStream(path);
    },
    delete: async (path) => {
      await fs.promises.rm(path, { force: true });
    },
  };
};
