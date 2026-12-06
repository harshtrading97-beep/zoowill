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
5. Open the product by selecting it in the catalogue or visiting `/products/109`. Check its card, detail page and search result. The production build creates the static product pages and sitemap from the catalogue.

## Photo kaise badlein

Find the product ID in `src/data/products.js`. Find the image name used by that record, then locate its export in `src/data/productImages.js`. Save the replacement in `src/assets/products/` and update the export path. The card, detail page, search and related products share the catalogue image source.

For a studio-preview version, keep the original photo in the project and run the preparation script. It produces a 1200 × 1200 WebP and a before/after page under `preview/studio-images/`.

```sh
uv run --with Pillow python scripts/prepare-studio-image.py 109 new-product path/to/original.jpg
```

Once the preview is approved, move the accepted WebP into the main product photos folder and update the matching export. Use `NEUTRAL_PLACEHOLDER_IMG` for a product whose photo is pending.

## Review kaise add karein

Open `src/data/reviews.js` and find `PRODUCT_REVIEWS`. Add the approved customer feedback under the product ID. Each entry can include a reviewer name, title, review text, rating from 1 to 5 and an ISO date such as `2026-12-06`. Set `verified` to `true` only for a confirmed purchase. Demo review copy lives in `docs/PRODUCT_REVIEW_DRAFTS.md` and its profiles in `src/data/demoReviewProfiles.js`.

## Build aur publish

```sh
npm run lint
npm run build
npm run preview
```

Use the preview URL to check the production build in `dist/`. Review the files in `git status`, stage the changes for this release, then commit and push:

```sh
git diff --cached --stat
git commit -m "Describe the ZoOwill update"
git push origin main
```

Open the existing ZoOwill project in Vercel and check its deployment for that commit. Redeploy there if needed, then check the homepage, category navigation and the updated product on the live site.
