const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function translationProvider(env) {
  const name = env.TRANSLATION_PROVIDER || "deepl";
  const key = env.TRANSLATION_API_KEY;
  if (!["deepl", "google"].includes(name)) throw new Error("Set TRANSLATION_PROVIDER to deepl or google.");
  if (!key) return null;

  const deepL = name === "deepl";
  const defaultUrl = deepL
    ? `https://${key.endsWith(":fx") ? "api-free" : "api"}.deepl.com/v2/translate`
    : "https://translation.googleapis.com/language/translate/v2";
  const endpoint = new URL(env.TRANSLATION_API_URL || defaultUrl);
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname);
  if (endpoint.protocol !== "https:" && !(endpoint.protocol === "http:" && loopback)) {
    throw new Error("TRANSLATION_API_URL must use HTTPS, except for local testing.");
  }

  return {
    wrap: deepL
      ? (text) => `<text>${text}</text>`
      : (text) => `<div>${text}</div>`,
    protect: deepL
      ? (token) => `<keep>${token}</keep>`
      : (token) => `<span class="notranslate">${token}</span>`,
    async translate(text, locale) {
      const headers = { "Content-Type": "application/json" };
      const body = deepL
        ? { text, source_lang: "EN", target_lang: locale.toUpperCase(), tag_handling: "xml", ignore_tags: ["keep"], split_sentences: "nonewlines" }
        : { q: text, source: "en", target: locale, format: "html", model: "nmt" };
      if (deepL) headers.Authorization = `DeepL-Auth-Key ${key}`;
      else headers["X-goog-api-key"] = key;

      for (let attempt = 0; attempt < 3; attempt++) {
        let response;
        try {
          response = await fetch(endpoint, {
            method: "POST", headers, body: JSON.stringify(body), redirect: "error", signal: AbortSignal.timeout(20_000),
          });
        } catch {
          if (attempt === 2) throw Object.assign(new Error(`${name} request failed or timed out`), { stop: true });
        }
        if (response?.ok) {
          let result;
          try { result = await response.json(); } catch { throw new Error(`${name} returned invalid JSON`); }
          const values = deepL ? result?.translations : result?.data?.translations;
          if (!Array.isArray(values) || values.length !== text.length) throw new Error(`${name} returned the wrong number of translations`);
          return values.map((entry) => deepL ? entry?.text : entry?.translatedText);
        }
        if (response && (![429, 500, 502, 503, 504].includes(response.status) || attempt === 2)) {
          const error = new Error(`${name} returned HTTP ${response.status}`);
          error.stop = [401, 403, 429, 456].includes(response.status) || response.status >= 500;
          throw error;
        }
        await sleep(500 * (2 ** attempt));
      }
    },
  };
}
