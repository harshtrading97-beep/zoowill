# ZoOwill Equestrian

A Vite and React catalogue for ZoOwill riding tack, horsewear and stable equipment. Use this guide to update the site locally before publishing it.

## Start the site

Open a terminal in this folder and run:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/` or the address Vite prints. Keep the terminal open while you work.

## Kya kahan rakha hai

| Folder or file | What to look for |
| --- | --- |
| `src/assets/products/` | Product photos. Each active photo starts with its product ID. |
| `src/assets/products/originals/` | Original PNG backups. |
| `src/assets/products/studio/` | Studio previews awaiting approval. The photo preparation script creates this folder when needed. |
| `src/assets/categories/`, `hero/`, `reviewers/`, `brand/` | Category artwork, homepage slides, demo portraits and the archived logo source. |
| `src/data/productImages.js` | Named image exports used by products, categories and the hero. |
| `src/data/products.js` | Product records, including names, prices, colours and Amazon links. |
| `src/data/navigation.js` | Category, subcategory and menu definitions. |
| `src/data/reviews.js` | Approved customer reviews and confirmed external ratings. |
| `pricing/Zoowill-Prices.xlsx` | Pricing and purchase links by product ID and currency. |
| `src/components/layout/`, `home/`, `catalogue/`, `reviews/`, `pages/` | Site components grouped by where they appear. |
| `src/styles/` | Global styles. Component styles sit beside their component. |
| `public/` | Public static files for the favicon, robots file and live logo at `/logo.jpeg`. |
| `docs/`, `preview/`, `scripts/` | Reference documents, photo previews and the photo preparation script. |

`src/main.jsx` starts the app. `src/App.jsx` connects the homepage, catalogue and product detail views.

The catalogue grid is in `src/components/catalogue/FeaturedCatalogue.jsx`. Shared colours such as `--color-surface` and `--color-blush` are defined in `src/styles/index.css`.

Keep the photo inventory table and approval sheets under `preview/studio-images/`.

## Naya product kaise add karein

1. Use the next product ID. New Arrivals shows the 12 highest product IDs, newest first. Save the product photo as `src/assets/products/<id>-<short-name>.webp`, using small letters and hyphens.
2. Export the photo in `src/data/productImages.js`. For a product with ID `109`, the entry might look like this:

   ```js
   export { default as newProductImg } from "../assets/products/109-new-product.webp";
   ```

3. In `src/data/products.js`, add `newProductImg` to the image import at the top. Copy a similar product record and replace its ID, name, price, category, subcategories, ASIN and Amazon URL with the correct details. Set `image: newProductImg`.
4. Use the category and subcategory IDs defined in `src/data/navigation.js`. Products with the same subcategory ID appear in that catalogue filter. Add the product ID to the relevant menu entry if you want a direct product link in the menu.
5. Add the matching row to the **Product Prices** sheet in `pricing/Zoowill-Prices.xlsx`. Use the same product ID and a link such as `https://zoowill.com/products/109`. The production build validates that the workbook has one row per catalogue product.
6. Run the [production preview checks](#build-aur-preview). Open the new product and check its card, detail page, search result and sitemap entry.

To remove a product, remove its catalogue record and pricing row and clear any direct menu references. The next production build drops its product page and sitemap entry.

## Photo kaise badlein

Find the product ID in `src/data/products.js`. Find the image name used by that record, then locate its export in `src/data/productImages.js`. Save the replacement in `src/assets/products/` and update the export path. The card, detail page, search and related products share the catalogue image source.

For a studio-preview version, keep the original photo in the project and run the preparation script. It produces a 1200 × 1200 WebP and a before/after page under `preview/studio-images/`.

```sh
uv run --with Pillow python scripts/prepare-studio-image.py 109 new-product path/to/original.jpg
```

Once the preview is approved, move the accepted WebP into the main product photos folder and update the matching export. Use `NEUTRAL_PLACEHOLDER_IMG` for a product whose photo is pending.

## Review kaise add karein

Open `src/data/reviews.js` and find `PRODUCT_REVIEWS`. Add the approved customer feedback under the product ID. Each entry can include a reviewer name, title, review text, rating from 1 to 5 and an ISO date such as `2026-12-06`. Set `verified` to `true` only for a confirmed purchase. Demo review copy lives in `docs/PRODUCT_REVIEW_DRAFTS.md` and its profiles in `src/data/demoReviewProfiles.js`.

## Build aur preview

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In PowerShell, use `npm.cmd` in these commands if script execution blocks `npm`. The preview serves the production files in `dist/`. If port `4173` is busy, choose a free port and use it in the local URLs below. [Local preview](http://127.0.0.1:4173/)

### Sitemap aur robots.txt

Every production build generates `dist/sitemap.xml` and the static product pages from `src/data/products.js`. The sitemap lists the homepage and one canonical `/products/<id>` URL per published product. Add or remove products through the catalogue workflow above. The sitemap updates automatically. [Sitemap generator](scripts/catalogue-seo.js) · [Live sitemap](https://zoowill.com/sitemap.xml)

Categories, subcategories and search are homepage filters. Language and currency are stored preferences. Keep drafts and studio previews outside the published catalogue. Sitemap entries use the production domain and exclude redirects, preview URLs and external purchase links.

1. Open the sitemap directly and confirm it returns XML. Check that new products appear once and removed products are absent. [Local sitemap](http://127.0.0.1:4173/sitemap.xml)
2. Open `robots.txt` directly and confirm it returns plain text with `Allow: /` and `Sitemap: https://zoowill.com/sitemap.xml`. [Local robots.txt](http://127.0.0.1:4173/robots.txt)
3. Open an affected product at `/products/<id>` and view its page source. The `rel="canonical"` link should point to `https://zoowill.com/products/<id>` even in local preview. [Example product](http://127.0.0.1:4173/products/1)

To count sitemap entries in PowerShell, leave the preview running and run this in a second terminal. The counts should match and equal one homepage plus one URL per published product.

```powershell
[xml]$sitemap = (Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:4173/sitemap.xml').Content
$urls = @($sitemap.urlset.url.loc)
[pscustomobject]@{
    TotalUrls = $urls.Count
    UniqueUrls = @($urls | Sort-Object -Unique).Count
}
```

## Publish on Vercel

For a production release, review the files in `git status`, stage the changes for this release, then commit and push.

```sh
git diff --cached --stat
git commit -m "Describe the ZoOwill update"
git push origin main
```

Open the existing ZoOwill project in Vercel and check its deployment for that commit. Vercel runs `npm run build`, serves `/sitemap.xml` and `/robots.txt` as static files, and serves the product pages at their extensionless URLs. After the release, check the homepage, category navigation, the affected products and both SEO files on the live site. [Live site](https://zoowill.com/) · [Live sitemap](https://zoowill.com/sitemap.xml) · [Live robots.txt](https://zoowill.com/robots.txt)

## Publishing multilingual copy

### Edit the English

| Copy | Where to edit |
| --- | --- |
| Product names, descriptions, captions, features, fit notes and specifications | `src/data/products.js` |
| Categories, subcategories and menu descriptions | `src/data/navigation.js` |
| Buttons, search and filter labels, homepage text and ordering help | `src/locales/en.json` |

Keep product IDs, category IDs and message keys stable. Keep variables such as `{count}` and `{seller}` in the message. Prices and seller links come from the existing pricing workflow. Reviews remain in their original language.

### Choose a provider and cache

The repository includes a generated translation cache for the current catalogue. The default build translates new or changed copy with local Firefox/Bergamot models. A build downloads the models when it first needs them. The storefront loads static locale files. [Firefox translation models](https://github.com/mozilla/translations) · [Pinned model downloads](https://huggingface.co/midudev/firefox-translations)

For cloud translation, set private `TRANSLATION_API_KEY` in Vercel **Project → Settings → Environment Variables**. The key selects DeepL by default. For Google Cloud Translation Basic, also set `TRANSLATION_PROVIDER=google`. `TRANSLATION_API_URL` can point to a compatible custom endpoint. Keep credentials outside source control and use their names without a `VITE_` prefix. [DeepL API](https://developers.deepl.com/api-reference/translate/request-translation) · [Google Cloud Translation authentication](https://cloud.google.com/translate/docs/authentication)

Connect a **private** Vercel Blob store with `BLOB_READ_WRITE_TOKEN` to carry new translations across deployments automatically. The build also reads `src/locales/seed-cache.json`, which you can refresh with `npm run translate -- --save-seed` and include with your English changes. [Vercel Blob setup](https://vercel.com/docs/vercel-blob)

### Preview and publish

`npm run dev` loads translations before starting Vite. If Vite is running when you edit English, run `npm run translate` and refresh the browser. For local cloud-provider settings, use `.env.local`. PowerShell users can substitute `npm.cmd` for `npm`.

```sh
npm run build
npm run preview
```

Push your copy change to the usual preview branch. Vercel runs the same build command, updates Russian, German and French from the English edits, and reuses translations for unchanged text. Check the updated product in each language before promoting the preview through your normal release process. The language selector uses the existing product and category URLs.

### Find and correct translation issues

Search the Vercel deployment’s **Build Logs** for `[translations]`. Provider errors show the locale and content key. Locally, the full report is `.translation-cache/report.json`. For example, `fr | empty translation | product.1.description` identifies product 1’s French description. Missing or invalid entries display the English source. The build reports a missing key when a cloud provider is selected.

Use `src/locales/glossary.json` for names that should stay as written. For an occasional correction, add it to `src/locales/overrides.json` under the locale and content key, such as `{"fr":{"spec.colour":{"source":"Colour","text":"Couleur"}}}`. The build checks that the English source still matches and that the correction preserves protected values. `src/locales/generated/` is build output.
