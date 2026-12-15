import { Transform, type Readable } from "stream";
import { pipeline } from "stream/promises";
import fs from "fs";
import $path from "path";

export interface IStorageService {
  save(stream: Readable, key: string): Promise<number>;
  read(key: string): Readable;
  delete(key: string): Promise<void>;
}

export const makeLocalStorageService = (deps: {
  rootDir: string;
}): IStorageService => {
  const { rootDir } = deps;

  fs.mkdirSync(rootDir, { recursive: true });

  const resolvePath = (key: string) => {
    if ($path.isAbsolute(key)) {
      throw new Error("Invalid storage key");
    }

    const filePath = $path.resolve(rootDir, key);
    const relative = $path.relative(rootDir, filePath);

    if (relative.startsWith("..") || $path.isAbsolute(relative)) {
      throw new Error("Invalid storage key");
    }

    return filePath;
  };

  return {
    save: async (stream, key) => {
      let size = 0;
      await pipeline(
        stream,
        new Transform({
          transform(chunk, _, callback) {
            size += chunk.length;
            callback(null, chunk);
          },
        }),
        fs.createWriteStream(resolvePath(key)),
      );
      return size;
    },
    read: (key) => {
      return fs.createReadStream(resolvePath(key));
    },
    delete: async (key) => {
      await fs.promises.rm(resolvePath(key), { force: true });
    },
  };
};
