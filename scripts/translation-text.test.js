import assert from "node:assert/strict";
import { test } from "node:test";
import { translationText } from "./translation-text.js";

const helper = translationText(["Zoowill", "Kashmiri Kathi", "Kashmiri Kathis"], ["ZW-GS-001", "ho-gr-pl-bru"]);
const source = "Zoowill Kashmiri Kathi, ID #1, ZW-GS-001, ho-gr-pl-bru, 20 × 9 × 6 cm, $4.71, https://example.com/p?q=3 and {count}.";
const { text, values } = helper.prepare(source, {
  wrap: (body) => `<text>${body}</text>`,
  protect: (token) => `<keep>${token}</keep>`,
});

test("preserves identifiers, measurements, prices, links, glossary terms and placeholders", () => {
  assert.deepEqual([...values.values()], [
    "Zoowill", "Kashmiri Kathi", "ID #1", "ZW-GS-001", "ho-gr-pl-bru",
    "20 × 9 × 6 cm", "$4.71", "https://example.com/p?q=3", "{count}",
  ]);
  assert.equal(helper.restore(text.replace(" and ", " und "), values, source), source.replace(" and ", " und "));
  assert.notEqual(helper.hash(source), helper.hash(source.replace(" and ", " with ")));
});

test("rejects blank translations and changed, duplicated or introduced protected values", () => {
  assert.throws(() => helper.restore("<text></text>", values, source), /empty translation/);
  assert.throws(() => helper.restore(text.replace("ZWXPROTECT3XZ", "ZWXPROTECT7XZ"), values, source), /protected token/);
  assert.throws(() => helper.restore(text.replace(" and ", " and 36 "), values, source), /protected text/);
  assert.equal(helper.valid(source, source.replace("$4.71", "$4.72")), false);
  assert.equal(helper.valid(source, source.replace("{count}", "")), false);
});
