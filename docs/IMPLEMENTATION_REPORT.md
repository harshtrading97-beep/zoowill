# ZoOwill catalogue delivery

The local catalogue contains 108 products in 10 categories. The overhaul fills all product content gaps, standardizes product photography presentation, completes the Rider & Apparel directory, and repairs Home reset and return-to-listing behavior. The React/Vite hash routes and existing enquiry channels remain the customer entry points.

## Product content and reviews

- Each of the 108 product records now has an individual description, a unique card caption and three or four highlights drawn from its recorded specifications. The original specification statements, prices, product identifiers and variant options are retained. The [content ledger](PRODUCT_CONTENT_AUDIT.md) records the result for every ID and lists the outstanding specification requests.
- The repository contains **0 genuine written reviews** across 108 products. There was no authentic text to edit.
- The [demo review document](PRODUCT_REVIEW_DRAFTS.md) has **540 clearly marked sample drafts**, five per product. The optional local preview uses fictional reviewer labels. The production bundle excludes the drafts.
- The 108 existing aggregate ratings and counts are retained in the product records. They need source confirmation before display. The public rating component reads confirmed external aggregates or authentic local review ratings. When both exist, the externally sourced aggregate retains its source label, and the written-review section shows its own count.
- To add approved feedback, enter records by numeric product ID in `src/data/reviews.js`. Record an aggregate in `PRODUCT_RATING_AGGREGATES` after confirming its source, count and average. Include the `verified` flag only with proof of purchase. The empty review state is displayed until authentic written feedback is added.
- For customer photos with publication permission, import the approved file into `src/data/reviews.js` and add it to the relevant review’s `photos` array as `{ src, alt }`. The gallery preserves each photo’s proportions and links to the full image. The supplied project contains no customer review photos.

## Product images

The [image audit](PRODUCT_IMAGE_AUDIT.md) classifies all 108 IDs. Fourteen product image mappings match the supplied artwork, two shared boot assignments need owner confirmation, and 92 products retain the placeholder. The same image field now serves cards, featured product listings, search and details. The themed mega-menu tiles continue to lead to categories. No product picture was replaced. The working tree has no original asset changes. See the [shoot list](MISSING_PRODUCT_IMAGES.csv) and [photo guide](CLIENT_PHOTOGRAPHY_GUIDE.md).

## Navigation and counts

Rider & Apparel subcategory names and grouping require final client confirmation. The [Rider & Apparel proposal](RIDER_CATEGORY_PROPOSAL.md) documents the four groups and eight products.

All Products counts each ID once. Category pills report all eligible products in that category, including secondary assignments. Their sum is 134, and the interface explains the overlap. The result counter and Load More use the active result set. Home controls clear category, subcategory, query, sort and price filters. The product Back control preserves the previous listing and scroll position when opened from that listing.

## SEO, performance and Lenis

- Product and collection routes update the browser title and description. The static HTML carries a homepage canonical and brand Open Graph metadata. The sitemap lists the root URL. Hash URLs share the same HTML document, limiting separate product indexing and previews. [Google JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- The detail route is loaded on demand. Vite puts React and motion dependencies in separate chunks, removing the baseline warning about a chunk over 500 kB. The product image frame reserves square space before loading. The hero initially loads the first and next slides. Below-the-fold images use lazy loading where the layout allows it. Original product image bytes are frozen, including the three large PNG files.
- **Lenis installed and active.** It is declared in `package.json` and initialized through `src/utils/smoothScroll.js` from `src/App.jsx`. The same integration leaves native scrolling active for reduced-motion users. Browser checks passed for anchored navigation and product return with normal motion enabled.

## File-by-file verification

Run `npm run dev` and open [the local site](http://localhost:5173/). The [final QA report](FINAL_QA_REPORT.md) records what was executed.

| File | Change and purpose | Local verification |
| --- | --- | --- |
| `index.html` | Homepage canonical, description and Open Graph metadata | Inspect the document head and Vite page source |
| `public/robots.txt` | Publishes the crawl policy and sitemap URL | Open `/robots.txt` |
| `public/sitemap.xml` | Lists the crawlable homepage | Open `/sitemap.xml` |
| `src/App.jsx` | Shared Home and product routes, listing restoration, lazy details and background focus isolation | Open a product from a filtered list, return, and use Home and browser history |
| `src/components/BestSellers.jsx` | Adds shared images, captions and approved-rating display to the featured carousel | Scroll to Featured Products and open a card |
| `src/components/BrandHeritage.jsx` | Defers the heritage image and respects reduced motion | Scroll to the heritage section |
| `src/components/CategoryShowcase.jsx` | Respects reduced motion in the category reveal | Open a category card with reduced motion enabled |
| `src/components/Collections.jsx` | Defers collection artwork and respects reduced motion | Scroll to collections and open a link |
| `src/components/FeaturedCatalogue.jsx` | Hash-based initialization, scoped filters, count explanation, catalogue metadata and sticky-header alignment | Use category and subcategory chips, search, sorting, quick filters and Load More |
| `src/components/Footer.jsx` | Shared Home logo action and consistent featured section wording | Click the footer logo and catalogue links |
| `src/components/Header.jsx` | Uses shared Home navigation and scopes the search keyboard shortcut | Try the logo and Ctrl+K before and during a detail view |
| `src/components/HeroSlider.jsx` | Adds carousel pause, defers unneeded slides and adjusts hero copy | Use pause, play, slide arrows and the catalogue link |
| `src/components/MegaMenu.jsx` | Renders the configured Rider groups and isolates closed menu links | Open Rider & Apparel and select a heading or product |
| `src/components/MobileMenu.jsx` | Renders Rider groups, manages drawer focus and closes on Escape | Open the menu at 390 px, expand Rider, and follow a link |
| `src/components/Navbar.jsx` | Transfers focus when a category submenu opens from the keyboard | Focus a category and press Down Arrow, then Escape |
| `src/components/Navigation.css` | Adds the four-column Rider menu and synchronizes visibility with keyboard focus | Open the Rider menu at 1024 px and 1440 px |
| `src/components/ProductCard.jsx` | Adds captions, consistent image framing, savings and rating presentation | Compare the catalogue card against its detail view |
| `src/components/ProductImage.jsx` | Centralizes the product image, dimensions, alt text, lazy loading and fallback | Compare image sources in listing, search and product details |
| `src/components/ProductReviews.jsx` | Displays confirmed ratings, approved feedback, optional customer photos and the honest empty state | Open a detail page and scroll to Customer reviews |
| `src/components/ReviewDraftPreview.jsx` | Shows five explicitly fictional review drafts on a product page in development | Open a local product URL with `?review-preview=1` before its hash |
| `src/components/QuickViewModal.jsx` | Adds overview, factual highlights, responsive breadcrumbs and review presentation | Open `/#product=22` and `/#product=75` on desktop and mobile |
| `src/components/SearchOverlay.jsx` | Uses shared images, captions, ratings and modal keyboard focus | Search by ASIN and press Enter |
| `src/data/navigation.js` | Centralizes Rider groups, context-aware product links, filters and metadata | Open a product through a Rider group and inspect the breadcrumb |
| `src/data/products.js` | Adds the description, caption and highlights for every listing | Inspect any product or use the 108-row [content ledger](PRODUCT_CONTENT_AUDIT.md) |
| `src/data/reviews.js` | Separates confirmed aggregates from genuine written review records | Compare with the review schema and the catalogue’s empty state |
| `src/index.css` | Adds shared presentation, focus indicators and reduced-motion rules | Check tab focus and image sizing at desktop and mobile widths |
| `src/utils/dialogFocus.js` | Cycles keyboard focus within open dialogs | Tab and Shift+Tab through an open search or product view |
| `src/utils/pageMetadata.js` | Updates title, description, Open Graph copy and error indexing state | Inspect the head when switching from category to product to an invalid route |
| `vite.config.js` | Builds cacheable React and motion chunks | Run `npm run build` and inspect chunk sizes |
| `docs/AUDIT_REPORT.md` | Records the original site findings and work plan | Compare the baseline counts with the current catalogue |
| `docs/CLIENT_PHOTOGRAPHY_GUIDE.md` | Specifies the exact photography handoff | Compare with the shoot list before preparing images |
| `docs/DEPLOYMENT_CHECKLIST.md` | Lists build, review and release checks | Follow it when committing and deploying |
| `docs/FINAL_QA_REPORT.md` | Records browser and production outcomes | Reproduce the scenarios in the test table |
| `docs/IMPLEMENTATION_REPORT.md` | Summarizes delivery and traces each file change | Use the local verification column |
| `docs/MISSING_PRODUCT_IMAGES.csv` | Lists 92 missing images, ASINs and exact expected paths | Open as UTF-8 CSV and compare IDs and filenames |
| `docs/PRODUCT_CONTENT_AUDIT.md` | Records copy completion and source specification gaps by ID | Check individual product links against its ledger row |
| `docs/PRODUCT_IMAGE_AUDIT.md` | Classifies every baseline image and records owner follow-up | Compare the two shared boot records and the #22/#75 placeholders |
| `docs/PRODUCT_REVIEW_DRAFTS.md` | Provides 540 labelled drafts for editorial review | Locate a product by ID or view its five drafts in the local preview |
| `docs/RIDER_CATEGORY_PROPOSAL.md` | Lists proposed names and group membership for approval | Compare four groups with the desktop and mobile menus |

## Remaining client inputs

| Input | Outstanding work |
| --- | --- |
| Authentic product photos | Supply the 92 shoot-list assets and confirm the exact photo for #3 and #26 |
| Genuine customer feedback | Provide authorized text and evidence for any rating aggregate or verified-purchase badge |
| Product documentation | Confirm the specs and fitting data in the product content audit, including helmet and vest certification |
| Approval | Confirm the Rider & Apparel grouping |
| External verification | Amazon blocked sampled listing requests. Check storefront identity, availability and ratings with owner access |
| Release | Commit, push and redeploy through the existing Vercel project, then verify the live site |
