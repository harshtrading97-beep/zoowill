import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const modelBase = new URL("https://huggingface.co/midudev/firefox-translations/resolve/main/");
// Pin the checksums of the mirrored Firefox models. The model cache remains
// usable offline and rejects downloads that differ from the selected version.
const models = {
  ru: {
    model: ["model.enru.intgemm.alphas.bin", "184cb5cda528eeefc0f75f5d0035d787b71d74af135e3c5608d01ae02ecfb920"],
    lex: ["lex.50.50.enru.s2t.bin", "4d91839726b960e70b6d05c53d0cffd16262832b1c0e1ea99d66f412dcc6a239"],
    vocab: ["vocab.enru.spm", "56ee63e14e8cb926c394242adc3ed7cc602644c3d33058cff2ce2959d52a6258"],
  },
  de: {
    model: ["model.ende.intgemm.alphas.bin", "8df29d9494d19f47fd5d97c6a73474c6f657e9f81c1a607c431d02befdf3810f"],
    lex: ["lex.50.50.ende.s2t.bin", "7ed39f1cffbd68a27ddf05bbfe068de2060f1d7e69f1a20e27ae923551dd7393"],
    vocab: ["vocab.ende.spm", "69f730becafa48e3bb2c244eab66456877c08959a02f2bd5519b5a3088b62f9c"],
  },
  fr: {
    model: ["model.enfr.intgemm.alphas.bin", "6322e296d4fecfe395a8d5723da4ec37ecbe6d7613bb1dfcf4b28e2a47498b68"],
    lex: ["lex.50.50.enfr.s2t.bin", "2585ed98d3af0bc949865aedeb390493d591f56870814376e73e4144c41ed059"],
    vocab: ["vocab.enfr.spm", "783abf3abe075afdf8d85d233994bef2c3a064e935ab1bed946820aff6ac002a"],
  },
};

// Give the model the equestrian sense of words with unrelated common meanings.
const catalogueTerms = [
  [/\briding tack\b/gi, "horse riding equipment"],
  [/\bsaddlery\b/gi, "saddle equipment"],
  [/\bstable essentials\b/gi, "essentials for horse stables"],
  [/\bhorsewear\b/gi, "horse clothing"],
  [/\bbulk and sizing enquiries\b/gi, "questions about bulk orders and sizes"],
];

function prepareCatalogueText(text) {
  return catalogueTerms.reduce((copy, [pattern, replacement]) => copy.replace(pattern, replacement), text);
}

function spaceProtectedTokens(text) {
  return text.replace(/([\p{L}\d])(<code>ZWXPROTECT\d+XZ<\/code>)/gu, "$1 $2")
    .replace(/(<\/code>)([\p{L}\d])/gu, "$1 $2");
}

async function createTranslator(cacheDir) {
  const { BatchTranslator, TranslatorBacking } = await import("@mkljczk/bergamot-translator");

  class ModelCache extends TranslatorBacking {
    async loadModelRegistry() {
      return Object.entries(models).map(([to, files]) => ({
        from: "en", to,
        files: Object.fromEntries(Object.entries(files).map(([type, [filename, hash]]) => [
          type, { name: new URL(`en-${to}/${filename}`, modelBase).href, expectedSha256Hash: hash },
        ])),
      }));
    }

    async fetch(url, checksum) {
      if (!url.startsWith(modelBase.href) || !/^[a-f0-9]{64}$/.test(checksum)) throw new Error("Invalid model metadata");
      const path = resolve(cacheDir, checksum);
      const hash = (buffer) => createHash("sha256").update(buffer).digest("hex");
      let cached;
      try { cached = await readFile(path); } catch (error) { if (error.code !== "ENOENT") throw error; }
      if (cached && hash(cached) === checksum) return Uint8Array.from(cached).buffer;

      const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
      if (!response.ok) throw new Error(`Model file returned HTTP ${response.status}`);
      const bytes = await response.arrayBuffer();
      if (hash(Buffer.from(bytes)) !== checksum) throw new Error("Translation model checksum did not match");
      await mkdir(cacheDir, { recursive: true });
      const temporary = `${path}.${randomUUID()}.tmp`;
      await writeFile(temporary, Buffer.from(bytes));
      await rename(temporary, path);
      return bytes;
    }
  }

  const options = { workers: 1, batchSize: 16, pivotLanguage: null, cacheSize: 512,
    workerUrl: new URL("translation-bergamot-worker.js", import.meta.url).href };
  const backing = new ModelCache(options);
  return new BatchTranslator(options, backing);
}

export function bergamotProvider(cacheDir) {
  let translator;
  return {
    wrap: (text) => `<p>${text}</p>`,
    protect: (token) => `<code>${token}</code>`,
    async translate(batch, locale) {
      try {
        translator ??= await createTranslator(cacheDir);
        return await Promise.all(batch.map(async (text) => {
          const { target } = await translator.translate({ from: "en", to: locale, text: prepareCatalogueText(text), html: true });
          return spaceProtectedTokens(target.text);
        }));
      } catch (error) {
        throw Object.assign(new Error(`Local translation failed: ${error.message}`), { stop: true });
      }
    },
    close() { translator?.delete(); },
  };
}
