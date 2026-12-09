import en from "./en.json";
import { categoryShowcase, products } from "../data/products";
import { CATALOGUE_TABS, EXTRA_SUBFILTERS, getNavCategoryById, NAV_CATEGORIES, NEW_ARRIVALS_ID } from "../data/navigation";

export const languages = { en: "English", ru: "Русский", de: "Deutsch", fr: "Français" };
export const targetLocales = ["ru", "de", "fr"];
export const productFields = ["name", "caption", "description", "imageAlt", "badge", "fitNote", "genericName", "countryOfOrigin"];
export const specificationKey = (label) => `spec.${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;

export function productCopyEntries(product) {
  const prefix = `product.${product.id}`;
  return [
    ...productFields.map((field) => [`${prefix}.${field}`, product[field]]),
    [`${prefix}.sizeGuide.flatMeasurements`, product.sizeGuide?.flatMeasurements],
    ...(product.highlights ?? []).map((text, index) => [`${prefix}.highlights.${index}`, text]),
    ...Object.entries(product.specifications ?? {}).flatMap(([label, value]) => [
      [specificationKey(label), label],
      [`${prefix}.${specificationKey(label)}`, value],
    ]),
  ];
}

function fields(prefix, record, names) {
  return names.map((name) => [`${prefix}.${name}`, record[name]]);
}

function categoryEntries(category) {
  const prefix = `nav.${category.id}`;
  return [
    ...fields(prefix, category, ["label", "shortDesc"]),
    ...(category.featured ? fields(`${prefix}.featured`, category.featured, ["title", "sub"]) : []),
    ...category.columns.flatMap((column) => {
      const key = `${prefix}.${column.id}`;
      return [
        ...fields(key, column, ["heading", "shortDesc"]),
        ...column.items.flatMap((item) => fields(`${key}.${item.id}`, item, ["label", "shortDesc"])),
      ];
    }),
  ];
}

const navigationEntries = [
  ["nav.all.label", CATALOGUE_TABS[0].label],
  ...categoryEntries(getNavCategoryById(NEW_ARRIVALS_ID)),
  ...NAV_CATEGORIES.flatMap(categoryEntries),
  ...Object.entries(EXTRA_SUBFILTERS).flatMap(([id, filter]) => fields(`nav.${id}`, filter, ["itemLabel", "shortDesc"])),
  ...categoryShowcase.flatMap((category) => fields(`showcase.${category.id}`, category, ["label", "description"])),
].filter(([, text]) => text?.trim());

// Navigation helpers return English labels alongside stable IDs. Reuse the same
// translation wherever the same label appears, including breadcrumbs and filters.
const navigationKeys = new Map();
for (const [key, text] of navigationEntries) {
  if (!navigationKeys.has(text)) navigationKeys.set(text, key);
}

export function translateNavigation(text, dictionary) {
  return dictionary[navigationKeys.get(text)] ?? text;
}

export function sourceMessages() {
  const entries = [...Object.entries(en), ...navigationEntries.filter(([key, source]) => navigationKeys.get(source) === key),
    ...products.flatMap(productCopyEntries)];
  return Object.fromEntries(entries.filter(([, text]) => typeof text === "string" && text.trim()));
}
