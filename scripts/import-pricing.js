import { readFile, writeFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { unzipSync, strFromU8 } from "fflate";
import { DOMParser } from "@xmldom/xmldom";
import { runnerImport } from "vite";

const currencies = ["INR", "USD", "EUR"];
const elements = (node, tag) => Array.from(node.getElementsByTagNameNS("*", tag));
const first = (node, tag) => elements(node, tag)[0];

function readRows(bytes) {
  const parts = unzipSync(bytes);
  const xml = (file) => {
    if (!parts[file]) throw new Error(`Workbook is missing ${file}`);
    return new DOMParser().parseFromString(strFromU8(parts[file]), "application/xml");
  };
  const sheet = elements(xml("xl/workbook.xml"), "sheet").find(s => s.getAttribute("name") === "Product Prices");
  if (!sheet) throw new Error('Missing sheet "Product Prices"');
  const id = sheet.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
  const target = elements(xml("xl/_rels/workbook.xml.rels"), "Relationship").find(r => r.getAttribute("Id") === id)?.getAttribute("Target");
  if (!target) throw new Error("Missing Product Prices sheet file");
  const strings = parts["xl/sharedStrings.xml"] ? elements(xml("xl/sharedStrings.xml"), "si").map(s => elements(s, "t").map(t => t.textContent).join("")) : [];
  const rows = elements(xml(path.posix.resolve("/xl", target).slice(1)), "row");
  return rows.map(row => {
    const cells = new Map();
    for (const c of elements(row, "c")) {
      const ref = c.getAttribute("r");
      const type = c.getAttribute("t") || "n";
      const raw = first(c, "v")?.textContent;
      let value = raw;
      if (type === "inlineStr") value = elements(c, "t").map(t => t.textContent).join("");
      if (type === "s") value = strings[Number(raw)];
      cells.set(ref.replace(/\d+$/, ""), {
        value, type, error: first(c, "f") && !raw ? "formula has no saved result" : type === "e" ? `Excel error ${raw}` : null,
      });
    }
    return { number: row.getAttribute("r"), cells };
  });
}

function validateUrl(raw) {
  try {
    const url = new URL(raw);
    return /^https:\/\//i.test(raw) && !/[\s\\]/.test(raw) && url.hostname.includes(".") &&
      !url.username && !url.password && !["zoowill.com", "www.zoowill.com"].includes(url.hostname);
  } catch { return false; }
}

export function importPricing(bytes, products, { originalWorkbook = false } = {}) {
  const rows = readRows(bytes);
  const header = rows.find(row => [...row.cells.values()].some(c => c.value === "Product ID"));
  if (!header) throw new Error('Product Prices: missing "Product ID" header');
  const columns = new Map();
  const errors = [];
  for (const [col, { value }] of header.cells) {
    if (!value) continue;
    if (columns.has(value)) errors.push(`${col}${header.number}: duplicate header ${value}`);
    columns.set(value, col);
  }
  const required = ["Product Name", "Product Link", ...currencies.map(c => `Price (${c})`)];
  if (!originalWorkbook) required.push(...currencies.flatMap(c => [`Buy URL (${c})`, `Seller (${c})`]));
  for (const key of required) {
    if (!columns.has(key)) errors.push(`Row ${header.number}: missing column ${key}`);
  }
  if (errors.length) throw new Error(errors.join("\n"));
  const known = new Map(products.map(p => [p.id, p]));
  const seen = new Set();
  const output = {};
  for (const { number, cells } of rows.slice(rows.indexOf(header) + 1)) {
    if (![...cells.values()].some(c => c.error || (c.value != null && c.value !== ""))) continue;
    const error = (key, message) => errors.push(`Product Prices!${columns.get(key)}${number} (${key}): ${message}`);
    const cell = key => cells.get(columns.get(key));
    const read = key => {
      const c = cell(key);
      if (c?.error) error(key, c.error);
      return c?.value ?? "";
    };
    const rawId = read("Product ID");
    const id = Number(rawId);
    if (!rawId || !Number.isSafeInteger(id) || !known.has(id)) { error("Product ID", `unknown or missing ID "${rawId}"`); continue; }
    if (seen.has(id)) error("Product ID", `duplicate ID ${id}`);
    seen.add(id);
    if (read("Product Link") !== `https://zoowill.com/products/${id}`) error("Product Link", `reference URL does not match ID ${id}`);
    output[id] = {};
    for (const currency of currencies) {
      const priceKey = `Price (${currency})`;
      const value = read(priceKey);
      const price = value === "" ? null : Number(value);
      if (price !== null && (cell(priceKey)?.type !== "n" || !Number.isFinite(price) || price < 0 || price > Number.MAX_SAFE_INTEGER)) error(priceKey, "enter a non-negative number or leave blank");
      const linkKey = `Buy URL (${currency})`;
      const sellerKey = `Seller (${currency})`;
      const buyUrl = columns.has(linkKey) ? read(linkKey) || null : currency === "INR" ? known.get(id).amazonUrl : null;
      const seller = columns.has(sellerKey) ? read(sellerKey).trim() || null : currency === "INR" ? "Amazon India" : null;
      if (buyUrl && !validateUrl(buyUrl)) error(linkKey, "enter a full external HTTPS seller URL");
      if (buyUrl && !seller) error(sellerKey, "enter the seller name for this link");
      if (seller && cell(sellerKey)?.type === "n") error(sellerKey, "enter a seller name as text");
      output[id][currency] = { price, buyUrl, seller };
    }
  }
  for (const id of known.keys()) if (!seen.has(id)) errors.push(`Product Prices! column ${columns.get("Product ID")} (Product ID): missing ID ${id}`);
  if (errors.length) throw new Error(errors.join("\n"));
  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const source = process.argv[2] || "pricing/Zoowill-Prices.xlsx";
  const destination = process.argv[3] || "src/data/pricing.json";
  const temp = destination + "." + randomUUID() + ".tmp";
  try {
    const { module: { products } } = await runnerImport("/src/data/products.js", { configFile: false });
    const data = importPricing(await readFile(source), products, { originalWorkbook: process.argv.includes("--original") });
    await writeFile(temp, JSON.stringify(data, null, 2) + "\n");
    await rename(temp, destination);
    console.log(`Pricing validated: ${Object.keys(data).length} product IDs. Catalogue ready for build.`);
  } catch (error) {
    console.error("Pricing import failed. The previous published catalogue is still available.\n" + error.message);
    process.exitCode = 1;
  } finally {
    await rm(temp, { force: true });
  }
}
