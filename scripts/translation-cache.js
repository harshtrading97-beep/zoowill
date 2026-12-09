import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { dirname } from "node:path";

export async function readJson(path) {
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
}

export async function writeJson(path, data) {
  await mkdir(dirname(path), { recursive: true });
  const temporary = `${path}.${randomUUID()}.tmp`;
  await writeFile(temporary, JSON.stringify(data, null, 2) + "\n");
  await rename(temporary, path);
}

export function blobCache(token) {
  if (!token) return null;
  const path = "zoowill-translations/v1.json";
  const options = { access: "private", token };
  async function read() {
    const response = await get(path, { ...options, useCache: false });
    if (!response) return { entries: {}, etag: null };
    return { entries: await new Response(response.stream).json(), etag: response.blob.etag };
  }

  return {
    read,
    async save(entries, snapshot) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const missing = Object.entries(entries).filter(([key]) => !Object.hasOwn(snapshot.entries, key));
        if (!missing.length) return;
        const next = { ...snapshot.entries, ...Object.fromEntries(missing) };
        try {
          await put(path, JSON.stringify(next), {
            ...options, addRandomSuffix: false, allowOverwrite: Boolean(snapshot.etag),
            ifMatch: snapshot.etag ?? undefined, contentType: "application/json", cacheControlMaxAge: 60,
          });
          return;
        } catch (error) {
          if (attempt === 2) throw error;
          const latest = await read();
          if (!(error instanceof BlobPreconditionFailedError) && latest.etag === snapshot.etag) throw error;
          snapshot = latest;
        }
      }
    },
  };
}
