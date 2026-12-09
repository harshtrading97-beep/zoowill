import { createHash } from "node:crypto";
import { DOMParser } from "@xmldom/xmldom";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escapeXml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const marker = /ZWXPROTECT\d+XZ/g;
const signature = (values) => JSON.stringify([...values].sort());

export function translationText(glossary, identifiers) {
  const names = [...new Set([...glossary, ...identifiers])].sort((a, b) => b.length - a.length);
  const number = String.raw`\d+(?:[.,]\d+)*`;
  const unit = String.raw`(?:\s?[-‑–]?\s?(?:inches|inch|mm|cm|kg|lbs?|oz|ft|watts?|volts?|m|g|W|V)(?![\p{L}])|\s?[%+″"′])`;
  const quantity = String.raw`${number}(?:${unit})?(?:\s*(?:×|x|/|[–—-])\s*${number}(?:${unit})?)*(?:\+)?`;
  const protectedPattern = new RegExp([
    "https?://[^\\s<>'\"]+", "[\\w.+-]+@[\\w.-]+\\.[a-z]{2,}",
    String.raw`\{\w+\}`, String.raw`\b(?:ID\s*#?|#)${number}`,
    String.raw`(?:[₹$€£]\s*|\b(?:INR|USD|EUR)\s+)${quantity}`,
    String.raw`(?<![\p{L}\d])(?:${names.map(escapeRegex).join("|")})(?![\p{L}\d])`,
    String.raw`\b(?=[A-Z\d-]*\d)(?=[A-Z\d-]*[A-Z])[A-Z\d]+(?:-[A-Z\d]+)*\b`,
    quantity,
  ].join("|"), "giu");

  const protectedValues = (value) => value.match(protectedPattern) ?? [];
  const hasWords = (value) => /\p{L}/u.test(value.replace(protectedPattern, ""));
  function valid(source, target) {
    return typeof target === "string" && Boolean(target.trim()) &&
      signature(protectedValues(source)) === signature(protectedValues(target)) &&
      (!hasWords(source) || hasWords(target));
  }

  function prepare(source, provider) {
    const matches = [...source.matchAll(protectedPattern)];
    const values = new Map();
    let end = 0;
    let text = "";
    for (const match of matches) {
      const token = `ZWXPROTECT${values.size}XZ`;
      values.set(token, match[0]);
      text += escapeXml(source.slice(end, match.index)) + provider.protect(token);
      end = match.index + match[0].length;
    }
    return { text: provider.wrap(text + escapeXml(source.slice(end))), values };
  }

  function restore(raw, values, source) {
    if (typeof raw !== "string" || !raw.trim()) throw new Error("empty translation");
    const content = raw.replace(/&nbsp;/g, "&#160;").replace(/&apos;/g, "&#39;");
    let plain;
    try { plain = new DOMParser({ onError: () => { throw new Error(); } }).parseFromString(`<root>${content}</root>`, "text/xml").documentElement.textContent; }
    catch { throw new Error("invalid translation markup"); }
    if (!plain.trim()) throw new Error("empty translation");
    const used = new Set();
    const target = plain.replace(marker, (token) => {
      if (!values.has(token) || used.has(token)) throw new Error("changed or duplicated a protected token");
      used.add(token);
      return values.get(token);
    }).trim();
    if (used.size !== values.size || !valid(source, target)) throw new Error("missing or changed protected text");
    return target;
  }

  return {
    prepare, restore, valid,
    needsTranslation: hasWords,
    hash: (source) => createHash("sha256").update(JSON.stringify([source, protectedValues(source)])).digest("hex"),
  };
}
