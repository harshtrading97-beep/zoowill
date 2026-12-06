import { getCategoryLabel, NAV_CATEGORIES } from "./navigation";
import { products } from "./products";

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/\b(?:horse[\s-]*shoes?|naals?)\b/g, "horseshoe")
    .replace(/\b(?:jhools?|jhuls?)\b/g, "jhool")
    .replace(/\b(?:kathis?|kaathis?|khatis?)\b/g, "kathi")
    .replace(/\b(?:rakabs?|rakkabs?|rakaabs?)\b/g, "rakkab")
    .replace(/\b(?:sehras?|seharas?)\b/g, "sehra")
    .trim();
}

const searchIndex = products.map((product) => {
  const categories = [product.category, ...(product.secondaryCategories ?? [])];
  return {
    product,
    text: normalize([
      product.name, product.caption, product.description,
      ...Object.values(product.specifications ?? {}),
      ...categories.map(getCategoryLabel),
      ...(product.subcategories ?? []),
    ].join(" ")),
    words: normalize(product.name).match(/[a-z]+/g) ?? [],
  };
});

function differsByOneEdit(word, query) {
  if (Math.abs(word.length - query.length) > 1) return false;
  let i = 0;
  while (i < word.length && word[i] === query[i]) i++;
  if (word.length > query.length) return word.slice(i + 1) === query.slice(i);
  if (word.length < query.length) return word.slice(i) === query.slice(i + 1);
  return word.slice(i + 1) === query.slice(i + 1) ||
    (word[i] === query[i + 1] && word[i + 1] === query[i] && word.slice(i + 2) === query.slice(i + 2));
}

export function searchCatalogue(rawQuery, candidates = products) {
  const exact = rawQuery.trim().toLowerCase();
  if (!exact) return candidates;

  const skuMatch = candidates.find(({ sku, asin }) => sku.toLowerCase() === exact || asin?.toLowerCase() === exact);
  if (skuMatch) return [skuMatch];

  const query = normalize(exact);
  const ids = new Set(candidates.map(({ id }) => id));
  const entries = searchIndex.filter(({ product }) => ids.has(product.id));
  const categoryMatch = NAV_CATEGORIES.find(({ label }) => normalize(label) === query);
  const exactMatches = entries.filter(({ product, text }) =>
    text.includes(query) || product.sku.toLowerCase().includes(exact) ||
    product.asin?.toLowerCase().includes(exact) || categoryMatch?.matchProduct(product)
  );
  if (exactMatches.length || !/^[a-z]{5,}$/.test(query)) return exactMatches.map(({ product }) => product);

  const corrections = new Set(entries.flatMap(({ words }) => words.filter((word) => differsByOneEdit(word, query))));
  if (corrections.size !== 1) return [];
  const [correction] = corrections;
  return entries.filter(({ words }) => words.includes(correction)).map(({ product }) => product);
}
