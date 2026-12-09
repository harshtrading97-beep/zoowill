import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { runInThisContext } from "node:vm";
import { parentPort } from "node:worker_threads";

const location = new URL(import.meta.resolve("@mkljczk/bergamot-translator/worker/translator-worker.js"));

// The packaged engine uses a Web Worker interface and a CommonJS shim. Supply
// the worker interface directly so it can run in Node's ESM worker threads.
globalThis.self = {
  location,
  addEventListener(type, callback) { parentPort.on(type, (data) => callback({ data })); },
  postMessage(message) { parentPort.postMessage(message); },
  async fetch() {
    const bytes = await readFile(new URL("bergamot-translator-worker.wasm", location));
    return new Response(bytes, { headers: { "Content-Type": "application/wasm" } });
  },
  importScripts() {
    const engine = readFileSync(new URL("bergamot-translator-worker.js", location), "utf8");
    globalThis.Module = self.Module;
    runInThisContext(engine);
  },
};
globalThis.importScripts = self.importScripts;

await import(location.href);
