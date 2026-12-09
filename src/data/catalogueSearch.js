import { getCategoryLabel, NAV_CATEGORIES } from "./navigation";
import { products } from "./products";
import { productCopyEntries, translateNavigation } from "../locales/content";

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ß", "ss")
    .replace(/\b(?:horse[\s-]*shoes?|naals?)\b/g, "horseshoe")
    .replace(/\b(?:jhools?|jhuls?)\b/g, "jhool")
    .replace(/\b(?:kathis?|kaathis?|khatis?)\b/g, "kathi")
    .replace(/\b(?:rakabs?|rakkabs?|rakaabs?)\b/g, "rakkab")
    .replace(/\b(?:sehras?|seharas?)\b/g, "sehra")
    .trim();
}

const english = {};
const indexes = new WeakMap();

function searchIndex(dictionary) {
  if (indexes.has(dictionary)) return indexes.get(dictionary);
  const index = products.map((product) => {
    const categories = [product.category, ...(product.secondaryCategories ?? [])].map(getCategoryLabel);
    const headings = NAV_CATEGORIES.flatMap((category) => category.columns.flatMap((column) => [
      ...(column.productIds.includes(product.id) ? [column.heading] : []),
      ...column.items.filter((item) => item.productIds.includes(product.id)).map((item) => item.label),
    ]));
    const labels = [...categories, ...headings];
    return {
      product,
      text: normalize([
        product.name, product.caption, product.description,
        ...Object.values(product.specifications ?? {}),
        ...(product.subcategories ?? []), ...labels,
        ...labels.map((label) => translateNavigation(label, dictionary)),
        ...productCopyEntries(product).map(([key]) => dictionary[key]),
      ].join(" ")),
      words: normalize(`${product.name} ${dictionary[`product.${product.id}.name`] ?? ""}`).match(/\p{L}+/gu) ?? [],
    };
  });
  indexes.set(dictionary, index);
  return index;
}

function differsByOneEdit(word, query) {
  if (Math.abs(word.length - query.length) > 1) return false;
  let i = 0;
  while (i < word.length && word[i] === query[i]) i++;
  if (word.length > query.length) return word.slice(i + 1) === query.slice(i);
  if (word.length < query.length) return word.slice(i) === query.slice(i + 1);
  return word.slice(i + 1) === query.slice(i + 1) ||
    (word[i] === query[i + 1] && word[i + 1] === query[i] && word.slice(i + 2) === query.slice(i + 2));
}

export function searchCatalogue(rawQuery, candidates = products, dictionary = english) {
  const exact = rawQuery.trim().toLowerCase();
  if (!exact) return candidates;

  const skuMatch = candidates.find(({ sku, asin }) => sku.toLowerCase() === exact || asin?.toLowerCase() === exact);
  if (skuMatch) return [skuMatch];

  const query = normalize(exact);
  const ids = new Set(candidates.map(({ id }) => id));
  const entries = searchIndex(dictionary).filter(({ product }) => ids.has(product.id));
  const categoryMatch = NAV_CATEGORIES.find(({ label }) => normalize(label) === query ||
    normalize(translateNavigation(label, dictionary)) === query);
  const exactMatches = entries.filter(({ product, text }) =>
    text.includes(query) || product.sku.toLowerCase().includes(exact) ||
    product.asin?.toLowerCase().includes(exact) || categoryMatch?.matchProduct(product)
  );
  if (exactMatches.length || !/^\p{L}{5,}$/u.test(query)) return exactMatches.map(({ product }) => product);

  const corrections = new Set(entries.flatMap(({ words }) => words.filter((word) => differsByOneEdit(word, query))));
  if (corrections.size !== 1) return [];
  const [correction] = corrections;
  return entries.filter(({ words }) => words.includes(correction)).map(({ product }) => product);
}
