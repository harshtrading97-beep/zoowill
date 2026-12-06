import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { runnerImport } from "vite";
import { getMetadataTags, SITE_URL } from "../src/utils/pageMetadata.js";
import { getProductPath } from "../src/utils/productRoutes.js";

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => entities[character]);

function renderHead(template, metadata) {
  const { canonical, tags, structuredData } = getMetadataTags(metadata);
  const social = tags.map(([attribute, key, content]) =>
    `    <meta ${attribute}="${key}" content="${escape(content)}" />`);
  if (structuredData) {
    const schema = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
    social.push(`    <script id="page-structured-data" type="application/ld+json">${schema}</script>`);
  }

  return template.replace(
    /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/,
    () => [
      `<title>${escape(metadata.title)}</title>`,
      `    <link rel="canonical" href="${escape(canonical)}" />`,
      ...social,
    ].join("\n")
  );
}

export default function catalogueSeo() {
  let root;
  let outDir;
  return {
    name: "zoowill-catalogue-seo",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = resolve(root, config.build.outDir);
    },
    async writeBundle() {
      const indexPath = resolve(outDir, "index.html");
      const [template, manifestContent, { module: { products } }, { module: { getPageMetadata } }] = await Promise.all([
        readFile(indexPath, "utf8"),
        readFile(resolve(outDir, ".vite/manifest.json"), "utf8"),
        runnerImport("/src/data/products.js", { root, configFile: false }),
        runnerImport("/src/data/navigation.js", { root, configFile: false }),
      ]);
      const manifest = JSON.parse(manifestContent);
      const productLinks = products.map(({ id, name }) =>
        `<li><a href="${getProductPath(id)}">${escape(name)}</a></li>`).join("\n");
      const home = renderHead(template, getPageMetadata()).replace(
        "</body>",
        () => `<noscript><main><h1>ZoOwill Equestrian Catalogue</h1><ul>${productLinks}</ul></main></noscript></body>`
      );
      const missing = renderHead(template, {
        title: "Page Not Found | ZoOwill Equestrian",
        description: "Find equestrian tack and stable essentials in the ZoOwill catalogue.",
        noindex: true,
      }).replace('<div id="root"></div>',
        '<div id="root"><main><h1>Page not found</h1><a href="/">Back to ZoOwill</a></main></div>');
      const urls = ["/", ...products.map(({ id }) => getProductPath(id))];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) =>
        `  <url><loc>${escape(new URL(path, SITE_URL).href)}</loc></url>`).join("\n")}\n</urlset>\n`;

      await mkdir(resolve(outDir, "products"), { recursive: true });
      await Promise.all([
        writeFile(indexPath, home),
        writeFile(resolve(outDir, "404.html"), missing),
        writeFile(resolve(outDir, "sitemap.xml"), sitemap),
        ...products.map((product) => {
          const source = product.image;
          const file = source?.startsWith("/") && manifest[source.slice(1)]?.file;
          if (source?.startsWith("/") && !file) {
            throw new Error(`Missing built image for product ${product.id}: ${source}`);
          }
          const image = file ? `/${file}` : null;
          const photo = image
            ? `<img src="${escape(image)}" alt="${escape(product.name)}" width="320" height="320" style="max-width:100%;height:auto;object-fit:contain">`
            : "";
          const content = `<main style="max-width:720px;margin:2rem auto;padding:0 1rem"><a href="/#featured">Browse the catalogue</a><article><h1>${escape(product.name)}</h1>${photo}<p>${escape(product.description)}</p></article></main>`;
          const html = renderHead(template, getPageMetadata({ product: { ...product, image } }))
            .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
          return writeFile(resolve(outDir, `products/${product.id}.html`), html);
        }),
      ]);
    },
  };
}
