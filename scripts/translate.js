import { resolve } from "node:path";
import { runnerImport } from "vite";
import { bergamotProvider } from "./translation-bergamot.js";
import { blobCache, readJson, writeJson } from "./translation-cache.js";
import { translationProvider } from "./translation-providers.js";
import { translationText } from "./translation-text.js";

try { process.loadEnvFile(".env.local"); } catch (error) { if (error.code !== "ENOENT") throw error; }

const root = process.cwd();
const cacheDir = resolve(root, ".translation-cache");
const outDir = resolve(root, "src/locales/generated");
const seedPath = resolve(root, "src/locales/seed-cache.json");
const [catalogue, content, glossary, overrides, local, seed] = await Promise.all([
  runnerImport("/src/data/products.js", { root, configFile: false }),
  runnerImport("/src/locales/content.js", { root, configFile: false }),
  readJson(resolve(root, "src/locales/glossary.json")),
  readJson(resolve(root, "src/locales/overrides.json")),
  readJson(resolve(cacheDir, "translations.json")),
  readJson(seedPath),
]);
const { targetLocales, sourceMessages } = content.module;
const { products } = catalogue.module;
const identifiers = products.flatMap(({ sku, asin, partNumber }) => [sku, asin, partNumber]).filter(Boolean);
const text = translationText(glossary, identifiers);
const providerName = process.env.TRANSLATION_PROVIDER || (process.env.TRANSLATION_API_KEY ? "deepl" : "bergamot");
let provider;
try {
  provider = providerName === "bergamot"
    ? bergamotProvider(resolve(cacheDir, "models"))
    : translationProvider(process.env);
}
catch (error) { console.warn(`[translations] ${error.message}`); }
if (!process.env.TRANSLATION_API_KEY) {
  if (providerName === "bergamot") {
    console.log("[translations] Using cached translations and local Bergamot. Set a private TRANSLATION_API_KEY to use a cloud provider.");
  } else {
    console.warn("[translations] Set the private TRANSLATION_API_KEY build variable for the requested cloud provider. Using cache or English.");
  }
}

const remote = blobCache(process.env.BLOB_READ_WRITE_TOKEN);
if (process.env.VERCEL && !remote) {
  console.warn("[translations] Connect a private Vercel Blob store with BLOB_READ_WRITE_TOKEN to reuse translations across deployments.");
}
let snapshot;
if (remote) {
  try { snapshot = await remote.read(); }
  catch { console.warn("[translations] Could not read the private Vercel Blob cache. Check its connection and token."); }
}
const cache = { ...seed, ...local, ...snapshot?.entries };
const published = {};
const messages = Object.entries(sourceMessages()).map(([key, source]) => ({ key, source, hash: text.hash(source) }));
const report = { products: products.length, contentKeys: messages.length, locales: {} };
let stopProvider;

for (const locale of targetLocales) {
  const result = {};
  const failures = {};
  const pendingByHash = new Map();
  let reused = 0;
  let translated = 0;
  let corrected = 0;
  let unchanged = 0;
  for (const { key, source, hash } of messages) {
    const override = overrides[locale]?.[key];
    const cacheKey = `${locale}:${key}:${hash}`;
    if (override !== undefined) {
      if (override?.source !== source) {
        failures[key] = "override needs the matching English source";
      } else if (text.valid(source, override.text)) {
        result[key] = override.text.trim();
        corrected++;
        continue;
      } else {
        failures[key] = "override is empty or changed protected text";
      }
    }
    if (!text.needsTranslation(source)) {
      unchanged++;
    } else if (text.valid(source, cache[cacheKey])) {
      result[key] = cache[cacheKey];
      published[cacheKey] = result[key];
      reused++;
    } else if (provider) {
      if (!pendingByHash.has(hash)) pendingByHash.set(hash, { source, entries: [], ...text.prepare(source, provider) });
      pendingByHash.get(hash).entries.push({ key, cacheKey });
    } else {
      failures[key] ??= "translation provider needs setup";
    }
  }

  const pending = [...pendingByHash.values()];
  // Small requests stay below cloud API size limits and fit a local model batch.
  for (let offset = 0; offset < pending.length; offset += 12) {
    const batch = pending.slice(offset, offset + 12);
    try {
      if (stopProvider) throw new Error(stopProvider);
      const values = await provider.translate(batch.map((entry) => entry.text), locale);
      for (const [index, group] of batch.entries()) {
        try {
          const value = text.restore(values[index], group.values, group.source);
          for (const { key, cacheKey } of group.entries) result[key] = cache[cacheKey] = published[cacheKey] = value;
          translated += group.entries.length;
        } catch (error) {
          for (const { key } of group.entries) failures[key] = error.message;
        }
      }
    } catch (error) {
      if (error.stop) stopProvider = error.message;
      for (const group of batch) for (const { key } of group.entries) failures[key] = error.message;
    }
  }
  await writeJson(resolve(outDir, `${locale}.json`), result);
  report.locales[locale] = { reused, translated, corrected, unchanged, failures };
  const grouped = new Map();
  for (const [key, reason] of Object.entries(failures)) {
    if (reason === "translation provider needs setup") continue;
    if (!grouped.has(reason)) grouped.set(reason, []);
    grouped.get(reason).push(key);
  }
  for (const [reason, keys] of grouped) {
    for (let offset = 0; offset < keys.length; offset += 12) {
      console.warn(`[translations] ${locale} | ${reason} | ${keys.slice(offset, offset + 12).join(", ")}`);
    }
  }
  console.log(`[translations] ${locale}: ${translated} translated, ${reused} reused, ${corrected} overrides, ${unchanged} protected-only, ${Object.keys(failures).length} issues`);
}

provider?.close?.();
await writeJson(resolve(cacheDir, "translations.json"), cache);
await writeJson(resolve(cacheDir, "report.json"), report);
if (process.argv.includes("--save-seed")) await writeJson(seedPath, published);
if (snapshot) {
  try { await remote.save(cache, snapshot); }
  catch { console.warn("[translations] Could not save the private Vercel Blob cache. This build can use its translations, but later builds may need to retry them."); }
}
