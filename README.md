# Zoowill Equestrian

Zoowill is an online catalogue for saddlery, riding tack, horsewear and stable essentials. Customers browse products, choose a currency, and follow a seller link or enquire on WhatsApp. [Live website](https://zoowill.com/)

## Start here

You can ask Antigravity, Codex or another AI coding tool to make changes in Hindi, Hinglish or English. Give it access to the Zoowill project folder, or open the Zoowill repository in the tool. The project folder is the one that contains this README and `package.json`. [Zoowill repository](https://github.com/harshtrading97-beep/zoowill)

1. Paste the prompt below into your AI tool and replace the text in square brackets with your request.
2. Attach the approved text, photos or Excel workbook. For an existing product, give its website link or product ID, the number at the end of a link such as `/products/22`.
3. Open the preview the AI sends and check the change on your phone or desktop. Tell it what to correct, or approve the version you want to publish.

```text
Read README.md in the Zoowill project first. Look up my request in the file map and check the current files before you edit.

My change is [describe what to add, change or remove]. The affected page or product is [link, name or ID]. Use the approved information and files I attached. Ask me for any facts, prices, links or photos you need before publishing them.

Make the change in this project and preserve the work already in progress. Keep existing product IDs and links stable. Run the checks relevant to my change, show me the local preview and tell me which files changed and what I should check. Wait for my approval before publishing.
```

### Example requests

| If you want to | Say this to the AI |
| --- | --- |
| Add a product | “Ye photo, name, SKU, ASIN, Amazon link, specifications aur prices de raha hoon. Is product ko Saddles & Kathis mein add karo, Excel pricing row bhi add karo aur naya product link preview mein dikhao.” |
| Edit a product | “On `/products/22`, update the description and size from my attached sheet. Keep the product link and prices as they are.” |
| Change a price or seller | “Update product 22 to ₹1,499 and use this approved INR seller link. Keep the existing USD and EUR values. Show me the product in INR.” |
| Replace a photo | “Replace the main photo on `/products/22` with this approved image. Show me the product card and detail page.” |
| Remove a listing | “Remove this product from the catalogue, pricing workbook and any menu or Best Sellers references. Check what its old link shows and confirm its URL is absent from the sitemap.” |
| Change the homepage | “Use the attached photo for the first hero slide and use this wording for its heading. Check how it crops on a phone and a desktop.” |
| Replace a Collection card photo | “On Explore by Collection, replace the Horsewear & Turnout photo with the one attached. Keep the card layout and category link. Show me the new crop on a phone.” |
| Change the search panel | “Update the wording above Browse by Collection. Check that I can still find a product by name or SKU, open it, and switch currency.” |
| Change a question or answer | “In Ordering help, replace the answer for ‘How do I check the fit?’ with the text I attached. Keep one answer open at a time.” |
| Change a button or link | “Point the footer Wholesale Enquiries link to this approved WhatsApp number. Check whether the other enquiry buttons should use the same number.” |
| Change a translation | “On the French version of `/products/22`, use this approved wording for the description. Keep the English wording as it is.” |

## File map for the AI

Use the file map to find the source. Open the relevant code and follow its existing patterns. Most changes need only the files in one or two rows.

| Change | Where to look |
| --- | --- |
| Product name, SKU, ASIN, description, category, sizes, specifications, caption or image description | The `products` array in [`src/data/products.js`](src/data/products.js). Product cards, detail pages and search use this catalogue. |
| Prices, currency-specific purchase links and seller names | The **Product Prices** tab in [`pricing/Zoowill-Prices.xlsx`](pricing/Zoowill-Prices.xlsx). `scripts/import-pricing.js` generates the website's `src/data/pricing.json`. |
| Product, hero or category images | `src/assets/products/`, `src/assets/hero/` and `src/assets/categories/`. Named imports are in [`src/data/productImages.js`](src/data/productImages.js). |
| Desktop and mobile categories, subcategories and menu links | `src/data/navigation.js` defines the menu and catalogue filters. Product assignments are in `src/data/products.js`. Layout is in `Navbar.jsx`, `MegaMenu.jsx`, `MobileMenu.jsx` and `Navigation.css` under `src/components/layout/`. |
| Header, search button, logo, currency or language picker | `src/components/layout/Header.jsx`, `Logo.jsx`, `CurrencySelector.jsx` and `LanguageSelector.jsx`. The live logo asset is `public/logo.jpeg` and the tab icon is `public/favicon.svg`. |
| Homepage hero slides, arrows, dots and slideshow timing | `src/components/home/HeroSlider.jsx` and `HeroSlider.css`. Slide text and button labels use `heroSlider.*` in `src/locales/en.json`. Keep the slide’s image, text and links matched. |
| Category showcase, Best Sellers and Our Story | `CategoryShowcase.jsx`, `BestSellers.jsx` and `BrandHeritage.jsx` under `src/components/home/`. `BEST_SELLER_IDS` is in `src/data/products.js`. The homepage section order is in `src/App.jsx`. |
| Explore by Collection cards | [`Collections.jsx`](src/components/home/Collections.jsx) controls the cards, their category links and responsive photo crop. The dedicated photos are `src/assets/collections/kashmiri-saddlery.webp` and `src/assets/collections/horsewear-turnout.webp`. Copy uses `collections.*` in `src/locales/en.json`. |
| Catalogue grid and product cards | `FeaturedCatalogue.jsx` and `ProductCard.jsx` under `src/components/catalogue/`. Product search matching is shared with the header search panel through `src/data/catalogueSearch.js`. |
| Search panel, result rows and category shortcuts | [`SearchOverlay.jsx`](src/components/catalogue/SearchOverlay.jsx) and [`SearchOverlay.css`](src/components/catalogue/SearchOverlay.css). `Header.jsx` opens the panel from the search button or keyboard shortcut. Search labels use `searchOverlay.*` in `src/locales/en.json`, and category shortcuts use `NAV_CATEGORIES` in `src/data/navigation.js`. |
| Product page, buy bar and loading screen | `QuickViewModal.jsx`, `ProductModal.css`, `ProductLoading.jsx` and `ProductSpecifications.jsx` under `src/components/catalogue/`. `src/App.jsx` opens the product page at `/products/<id>`. |
| Galloping horse on the homepage welcome screen | `SiteIntro.jsx` and `SiteIntro.css` under `src/components/layout/`. The animation uses `src/assets/brand/zoowell-gallop.webp`, and `src/main.jsx` loads it. |
| Footer and wholesale card | `src/components/layout/Footer.jsx` and `Footer.css`. Footer copy uses `footer.*` in `src/locales/en.json`. The wholesale photo is `src/assets/brand/wholesale-equestrian-tack.webp`. |
| Ordering help questions, answers and accordion | Edit `footer.help.<id>.question` and `footer.help.<id>.answer` in `src/locales/en.json` for wording. `ORDER_HELP` in `src/components/layout/Footer.jsx` sets the question order and icons. The accordion styles are in `src/components/layout/Footer.css`. |
| Contact details, WhatsApp and company information | `CATALOGUE_META` in `src/data/products.js`, WhatsApp helpers in `src/data/navigation.js`, and the components listed in [Contact updates](#contact-updates). |
| Button labels, interface wording and translations | [`src/locales/en.json`](src/locales/en.json), `src/locales/overrides.json` and `src/locales/glossary.json`. See [Languages](#languages). |
| Customer reviews and verified ratings | `src/data/reviews.js`. Display components are under `src/components/reviews/`. |
| Shared fonts, colours and spacing | `src/styles/index.css`. Check the component’s own CSS or inline styles when a change applies to just one section. |
| Page addresses, search titles, sitemap and Vercel routing | `src/App.jsx`, `src/utils/productRoutes.js`, `src/utils/pageMetadata.js`, `src/data/navigation.js`, `scripts/catalogue-seo.js`, `public/robots.txt` and `vercel.json`. |

## Add, edit or remove a product

### Add a product

Give the AI the approved name, category, photo, SKU, ASIN (the Amazon product ID), Amazon link, description and specs. Include prices and seller links for any currencies you want to offer. Confirm measurements, materials and fit details before they go live.

1. In `src/data/products.js`, use the next unused product ID and a unique SKU and ASIN. Start from a similar product so the record follows the existing format. Enter the approved Amazon India product URL or `link.amazon` link, and describe the photo in `imageAlt`.
2. Use category and subcategory IDs from `src/data/navigation.js`. Add the product ID to a menu entry if it should appear as a direct menu shortcut. New Arrivals uses the 12 highest product IDs.
3. Put the approved WebP photo in `src/assets/products/<id>-<short-name>.webp`, use lowercase words with hyphens, export it from `src/data/productImages.js`, and use that export as the product's `image`. For an approved listing with a pending photo, the catalogue already has `NEUTRAL_PLACEHOLDER_IMG`.
4. Add one row to the **Product Prices** sheet in `pricing/Zoowill-Prices.xlsx`. Copy the product ID and name and use its public address as the **Product Link**, in the form `https://zoowill.com/products/<id>`. Set the approved prices and seller details in the relevant currency columns. The sheet's product identification cells are protected for routine price updates, so coordinate new rows or removals with the person maintaining the workbook.
5. Run the [preview checks](#preview-and-publish). Open the direct product link and check the photo, category, search result, prices and purchase buttons. The production build adds the page to the sitemap.

### Edit or remove a product

- **Edit details.** Use the existing product ID. Edit the approved facts in `src/data/products.js` and update the workbook if the name, price or seller information there needs to change. Check the card and detail page.
- **Move categories.** Update the product's category and subcategory assignments. Check for menu references in `src/data/navigation.js` and verify that the product appears in the intended filters.
- **Remove a listing.** Remove its published catalogue record and the matching workbook row together. Check direct menu references, Best Sellers and any associated ratings or reviews. A successful new build removes the static product page and sitemap entry. Keep the retired ID reserved for its original listing.

### Replace or prepare a photo

Find the photo export used by the product in `src/data/products.js` and locate its file in `src/data/productImages.js`. Replace the active WebP or update the export to point to the approved image. Update `imageAlt` if the new photo shows something different. Check the card, full detail view and mobile crop. Keep the original photo for reference. [Photography guide](docs/CLIENT_PHOTOGRAPHY_GUIDE.md)

For a studio review, the optional tool below prepares a square 1200 × 1200 WebP in `src/assets/products/studio/` and an original-versus-preview page in `preview/studio-images/`. Use an original file inside the project. After approval, place the chosen WebP in the active product photo folder and update its export.

```sh
uv run --with Pillow python scripts/prepare-studio-image.py 22 product-photo path/to/original.jpg
```

## Prices and purchase links

For a price-only change, edit the **Product Prices** tab in `pricing/Zoowill-Prices.xlsx`. Find the row by product ID. Keep the same workbook name, sheet name and headers. The workbook has separate columns for **INR**, **USD** and **EUR**.

| Excel field | What to enter |
| --- | --- |
| **Price** | An approved non-negative number in that currency. Leave it blank if the price is on enquiry. |
| **Buy URL** | The complete approved HTTPS link to that seller’s product listing. |
| **Seller** | The name shoppers should see for that link, such as Amazon India. A buy link needs a seller name. |

A blank price with a buy link shows **Check price at [seller]**. A blank buy link sends customers to the buying enquiry option. Leave the regional buy link and seller blank until a seller is approved. Keep existing affiliate URLs when a request changes only the price. The workbook controls what Zoowill displays. Seller prices are managed on the seller’s own site.

For local development, run `npm run pricing:import` after saving the workbook. A production build runs the same import automatically. If the checked-in `src/data/pricing.json` changes, include the regenerated file with the workbook update so development previews use the same values. For an Excel-only update through GitHub, use the dedicated pricing preview branch workflow. [Client pricing guide](pricing/CLIENT-GUIDE.md)

## Contact updates

Give the AI the old and new details and say whether the change applies to all enquiries, wholesale only or a single button. The same contact may appear in several places.

- Check the header, mobile menu and footer for displayed numbers, email addresses and their `tel:` and `mailto:` links.
- Check `CATALOGUE_META` for product enquiries, `src/data/navigation.js` for general and category WhatsApp links, and `HeroSlider.jsx` and `Footer.jsx` for wholesale links.
- Open the links in the preview and verify the destination and prefilled WhatsApp message. Use the approved phone number with its country code.

## Reviews

Add authorized feedback in `PRODUCT_REVIEWS` in `src/data/reviews.js` under the matching product ID. A review may include its ID, customer name, title, text, rating from 1 to 5, date in `YYYY-MM-DD` format, and approved photos with image descriptions. The website displays written reviews marked `verified: true`. Set this only for a confirmed purchase with approved feedback. For an external storefront average, use `PRODUCT_RATING_AGGREGATES` with the confirmed average, count and source. [Demo review drafts](docs/PRODUCT_REVIEW_DRAFTS.md)

## Languages

The site supports English, Russian, German and French. Edit the English source first. Product descriptions and specs come from `src/data/products.js`, category wording from `src/data/navigation.js`, and interface text from `src/locales/en.json`. Preserve existing message keys and placeholders such as `{count}` and `{seller}`. Reviews are shown in their original language.

The development and production build commands generate translations from the English source. If the development server is already running, use `npm run translate` and refresh. English is the fallback if a translation is unavailable. Check the changed text in the language picker, including mobile layouts for longer wording.

For a specific translation correction, edit the locale and message key in `src/locales/overrides.json` with the exact current English `source` and approved translated `text`. Terms that should stay as written belong in `src/locales/glossary.json`. The build generates `src/locales/generated/` from these sources.

The default build reuses cached translations and uses local Firefox/Bergamot models for new or changed copy. The first model download may need internet access. The repository includes `src/locales/seed-cache.json`, which a maintainer can refresh with `npm run translate -- --save-seed`. If a language falls back to English, check `.translation-cache/report.json` locally or search the Vercel build log for `[translations]`.

Optional cloud translation uses private `TRANSLATION_API_KEY` and `TRANSLATION_PROVIDER` settings in `.env.local` or Vercel. An API key selects DeepL by default. Use `TRANSLATION_PROVIDER=google` for Google Cloud Translation Basic. A compatible endpoint can be configured with `TRANSLATION_API_URL`. A connected private Vercel Blob store can share the cache using `BLOB_READ_WRITE_TOKEN`. Keep secret values in private environment settings. [Vercel Blob setup](https://vercel.com/docs/vercel-blob)

## Preview and publish

### For the client

1. Ask the AI for a preview link and the specific page or product to check. A link starting with `localhost` or `127.0.0.1` opens on the computer running the project.
2. Compare the preview with your request. For a product, check its photo, category, price, currency and purchase link. For a design or wording change, check both desktop and phone layouts. Try any link or menu that changed.
3. When you approve a hosted preview, ask the owner or maintainer to publish it through the existing Vercel project. A Vercel preview is a separate deployment. Use the same preview and approval process your team already uses. [Pricing preview steps](pricing/CLIENT-GUIDE.md)

### Quick checks for storefront changes

| Area | What to try in the preview |
| --- | --- |
| Search | Open the header search and enter `ZW-GS-006` to find the Wooden Grooming Brush. Try `saddle` to check **View All**, switch currency to see the result price update, and try an unmatched term to check **Reset Search**. On desktop, use Ctrl+K or ⌘K, the arrow keys, Enter and Esc. On a phone, tap the search field and scroll the result list. |
| Explore by Collection | Open `/#collections`. Check both photo crops on a phone and desktop, then open both cards to confirm they show the right catalogue categories. |
| Ordering help | Open `/#ordering-help`. Open a question, open a second to close the first, then close the second. Repeat with Tab and Enter on desktop and by tapping on a phone. |
| Loading screens | Start a fresh private browsing session and open the homepage without a section link to see the brief horse animation. The product loading screen appears separately while the product details load and is easiest to see with a slower connection. |

### Commands for the AI or maintainer

This is a React/Vite project. Use Node.js 24 for local work, the version used to check this project. Open the folder containing `package.json`. Install dependencies once, then start the development server.

```sh
npm ci
npm run dev
```

Open the address Vite prints, usually `http://localhost:5173/`. For a production check, use the commands below. In Windows PowerShell, use `npm.cmd` in place of `npm` if the shell blocks the npm script.

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

The preview reads the build from `dist/`. Open `http://127.0.0.1:4173/` and the affected page. If the port is already in use, use another free port and update the local preview link. Stop a local server with Ctrl+C when finished.

In a handover to the client, include the files changed, preview link, checks that ran, and anything still needed from the client. Before publishing approved work, review the changed files and use the intended Git branch. Vercel runs `npm run build` through the existing project configuration. After a release goes live, open the changed pages on the production domain. [Deployment checklist](docs/DEPLOYMENT_CHECKLIST.md)

## Search and sitemap

The public address of a product stays `https://zoowill.com/products/<id>`. Preserve it when renaming a product. Titles and descriptions for search and link previews use `getPageMetadata` in `src/data/navigation.js` and `src/utils/pageMetadata.js`.

Each production build generates a static page per published product and writes `dist/sitemap.xml`. The sitemap contains the homepage and one canonical URL per published product. Categories, subcategories and search are homepage filters. Language and currency are saved preferences. To add a new standalone page, check its route in `src/App.jsx`, its production output and its canonical before deciding if it belongs in the sitemap. Keep drafts and temporary previews outside the published catalogue. [Sitemap generator](scripts/catalogue-seo.js)

After adding or removing a product, check the build in the browser:

1. Open `/sitemap.xml`. It should show XML with one homepage and one entry per published product. Check for duplicate URLs and look for the affected product ID.
2. Open `/robots.txt`. It should show plain text with `Allow: /` and `Sitemap: https://zoowill.com/sitemap.xml`.
3. Open a product page and view its source. Search for `rel="canonical"`. Its main URL should point to that product on the production domain, including when viewing a local preview. [Live sitemap](https://zoowill.com/sitemap.xml) · [Live robots.txt](https://zoowill.com/robots.txt)

To count sitemap URLs in PowerShell, leave the production preview running and open a second terminal. Both counts should equal one homepage plus one URL per published product.

```powershell
[xml]$sitemap = (Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:4173/sitemap.xml').Content
$urls = @($sitemap.urlset.url.loc)
[pscustomobject]@{
    TotalUrls = $urls.Count
    UniqueUrls = @($urls | Sort-Object -Unique).Count
}
```

## Common problems

| What you see | Where to check |
| --- | --- |
| The build reports a missing or unknown product ID | Match rows in the pricing workbook with product records in `src/data/products.js`. The build log identifies the row or missing ID. |
| A new price still displays the old value | Save the workbook, run `npm run pricing:import` for development, and check that the correct currency is selected. The production build imports it automatically. |
| A product appears in search but in the wrong menu | Check its category and subcategory IDs and any direct menu references in `src/data/navigation.js`. |
| A photo is missing | Check the saved filename, the export in `src/data/productImages.js`, and the image assigned to the matching product record. |
| A translated label displays in English | Regenerate translations and look for the key in `.translation-cache/report.json` or Vercel build logs. Check for a stale override after an English wording change. |
| A Vercel preview asks you to sign in | Open the preview using the account that has access to the project. Your team’s existing preview protection applies. |
