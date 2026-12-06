# ZoOwill folder reorganization

## Current tree

~~~text
src/App.css
src/App.jsx
src/assets/bridles-&-bits.webp
src/assets/demo-reviewers/portraits-1.webp
src/assets/demo-reviewers/portraits-2.webp
src/assets/demo-reviewers/portraits-3.webp
src/assets/demo-reviewers/portraits-4.webp
src/assets/demo-reviewers/portraits-5.webp
src/assets/demo-reviewers/portraits-6.webp
src/assets/grooming-&-stable.webp
src/assets/halters-&-leads.webp
src/assets/harnesses.webp
src/assets/hero1.webp
src/assets/hero2.webp
src/assets/hero3.webp
src/assets/hero4.webp
src/assets/horse-protection-&-rugs.webp
src/assets/products/16-handwoven-cotton-nylon-lead-rope-with-metal-snap-hook.webp
src/assets/products/17-equestrian-body-protector-safety-vest.webp
src/assets/products/18-steel-horseshoes.webp
src/assets/products/19-fleece-lined-overreach-bell-boots-with-hook-and-loop-closure.webp
src/assets/products/21-fleece-horse-leg-wraps-bandages.webp
src/assets/products/black-rubber-curry-comb-showcase.webp
src/assets/products/brown-leather-belt-showcase.webp
src/assets/products/burgundy-horse-saddle-pad-showcase.webp
src/assets/products/horse-grooming-brush-showcase.webp
src/assets/products/horse-hoof-pick-brush-showcase.webp
src/assets/products/orange-horse-leg-wraps-showcase.webp
src/assets/products/red-horse-bell-boots-showcase.webp
src/assets/products/red-horse-hay-net-showcase.webp
src/assets/products/white-flat-horse-lead-rope-showcase.webp
src/assets/products/zoowil-black-horse-hoof-boots.webp
src/assets/products/zoowil-black-riding_breeches.png
src/assets/products/zoowil-grooming-animal-brush.png
src/assets/products/zoowil-horse-cow-metal-grooming-brush.png
src/assets/products/zoowil-horse-grooming-wooden-brush-red-bristles.webp
src/assets/products/zoowil-red-nylon-foal-halter-pony-size.webp
src/assets/react.svg
src/assets/rider-&-apparel.webp
src/assets/saddles_&-kathis.webp
src/assets/stirrups-&-girths.webp
src/assets/vite.svg
src/components/BestSellers.jsx
src/components/BrandHeritage.jsx
src/components/CategoryLink.jsx
src/components/CategoryShowcase.jsx
src/components/Collections.jsx
src/components/DemoReviews.jsx
src/components/FeaturedCatalogue.jsx
src/components/Footer.jsx
src/components/Header.jsx
src/components/HeroSlider.jsx
src/components/Logo.jsx
src/components/MegaMenu.jsx
src/components/MegaMenuColumn.jsx
src/components/MobileMenu.jsx
src/components/Navbar.jsx
src/components/Navigation.css
src/components/NotFoundPage.jsx
src/components/ProductCard.jsx
src/components/ProductImage.jsx
src/components/ProductModal.css
src/components/ProductReviews.jsx
src/components/QuickViewModal.jsx
src/components/ReviewCard.css
src/components/ReviewCard.jsx
src/components/SearchOverlay.jsx
src/data/demoReviewProfiles.js
src/data/navigation.js
src/data/products.js
src/data/reviews.js
src/index.css
src/main.jsx
src/utils/dialogFocus.js
src/utils/pageMetadata.js
src/utils/smoothScroll.js
~~~

## Moves completed

| Current path | New path | Reason |
| --- | --- | --- |
| `src/components/Header.jsx` | `src/components/layout/Header.jsx` | Group layout code. |
| `src/components/Footer.jsx` | `src/components/layout/Footer.jsx` | Group layout code. |
| `src/components/Navbar.jsx` | `src/components/layout/Navbar.jsx` | Group layout code. |
| `src/components/MegaMenu.jsx` | `src/components/layout/MegaMenu.jsx` | Group layout code. |
| `src/components/MegaMenuColumn.jsx` | `src/components/layout/MegaMenuColumn.jsx` | Group layout code. |
| `src/components/MobileMenu.jsx` | `src/components/layout/MobileMenu.jsx` | Group layout code. |
| `src/components/Logo.jsx` | `src/components/layout/Logo.jsx` | Group layout code. |
| `src/components/CategoryLink.jsx` | `src/components/layout/CategoryLink.jsx` | Group layout code. |
| `src/components/Navigation.css` | `src/components/layout/Navigation.css` | Group layout code. |
| `src/components/HeroSlider.jsx` | `src/components/home/HeroSlider.jsx` | Group home code. |
| `src/components/CategoryShowcase.jsx` | `src/components/home/CategoryShowcase.jsx` | Group home code. |
| `src/components/Collections.jsx` | `src/components/home/Collections.jsx` | Group home code. |
| `src/components/BestSellers.jsx` | `src/components/home/BestSellers.jsx` | Group home code. |
| `src/components/BrandHeritage.jsx` | `src/components/home/BrandHeritage.jsx` | Group home code. |
| `src/components/FeaturedCatalogue.jsx` | `src/components/catalogue/FeaturedCatalogue.jsx` | Group catalogue code. |
| `src/components/ProductCard.jsx` | `src/components/catalogue/ProductCard.jsx` | Group catalogue code. |
| `src/components/ProductImage.jsx` | `src/components/catalogue/ProductImage.jsx` | Group catalogue code. |
| `src/components/QuickViewModal.jsx` | `src/components/catalogue/QuickViewModal.jsx` | Group catalogue code. |
| `src/components/ProductModal.css` | `src/components/catalogue/ProductModal.css` | Group catalogue code. |
| `src/components/SearchOverlay.jsx` | `src/components/catalogue/SearchOverlay.jsx` | Group catalogue code. |
| `src/components/ProductReviews.jsx` | `src/components/reviews/ProductReviews.jsx` | Group reviews code. |
| `src/components/ReviewCard.jsx` | `src/components/reviews/ReviewCard.jsx` | Group reviews code. |
| `src/components/ReviewCard.css` | `src/components/reviews/ReviewCard.css` | Group reviews code. |
| `src/components/DemoReviews.jsx` | `src/components/reviews/DemoReviews.jsx` | Group reviews code. |
| `src/components/NotFoundPage.jsx` | `src/components/pages/NotFoundPage.jsx` | Group pages code. |
| `src/index.css` | `src/styles/index.css` | Group global styles. |
| `src/App.css` | `src/styles/App.css` | Group global styles. |
| `src/assets/saddles_&-kathis.webp` | `src/assets/categories/saddles-kathis.webp` | Group category artwork and normalize filenames. |
| `src/assets/harnesses.webp` | `src/assets/categories/harnesses.webp` | Group category artwork and normalize filenames. |
| `src/assets/bridles-&-bits.webp` | `src/assets/categories/bridles-bits.webp` | Group category artwork and normalize filenames. |
| `src/assets/halters-&-leads.webp` | `src/assets/categories/halters-leads.webp` | Group category artwork and normalize filenames. |
| `src/assets/stirrups-&-girths.webp` | `src/assets/categories/stirrups-girths.webp` | Group category artwork and normalize filenames. |
| `src/assets/horse-protection-&-rugs.webp` | `src/assets/categories/horse-protection-rugs.webp` | Group category artwork and normalize filenames. |
| `src/assets/grooming-&-stable.webp` | `src/assets/categories/grooming-stable.webp` | Group category artwork and normalize filenames. |
| `src/assets/rider-&-apparel.webp` | `src/assets/categories/rider-apparel.webp` | Group category artwork and normalize filenames. |
| `src/assets/hero1.webp` | `src/assets/hero/hero1.webp` | Group hero photos. |
| `src/assets/hero2.webp` | `src/assets/hero/hero2.webp` | Group hero photos. |
| `src/assets/hero3.webp` | `src/assets/hero/hero3.webp` | Group hero photos. |
| `src/assets/hero4.webp` | `src/assets/hero/hero4.webp` | Group hero photos. |
| `src/assets/demo-reviewers/portraits-1.webp` | `src/assets/reviewers/portraits-1.webp` | Group demo reviewer portraits. |
| `src/assets/demo-reviewers/portraits-2.webp` | `src/assets/reviewers/portraits-2.webp` | Group demo reviewer portraits. |
| `src/assets/demo-reviewers/portraits-3.webp` | `src/assets/reviewers/portraits-3.webp` | Group demo reviewer portraits. |
| `src/assets/demo-reviewers/portraits-4.webp` | `src/assets/reviewers/portraits-4.webp` | Group demo reviewer portraits. |
| `src/assets/demo-reviewers/portraits-5.webp` | `src/assets/reviewers/portraits-5.webp` | Group demo reviewer portraits. |
| `src/assets/demo-reviewers/portraits-6.webp` | `src/assets/reviewers/portraits-6.webp` | Group demo reviewer portraits. |
| `src/assets/products/zoowil-grooming-animal-brush.png` | `src/assets/products/originals/1-oval-all-purpose-grooming-brush-original.png` and `src/assets/products/1-oval-all-purpose-grooming-brush.webp` | Preserve the original PNG and create a lossless ID-named WebP. |
| `src/assets/products/zoowil-black-riding_breeches.png` | `src/assets/products/originals/2-black-riding-breeches-original.png` and `src/assets/products/2-black-riding-breeches.webp` | Preserve the original PNG and create a lossless ID-named WebP. |
| `src/assets/products/zoowil-black-horse-hoof-boots.webp` | `src/assets/products/3-black-horse-hoof-boots.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/zoowil-horse-cow-metal-grooming-brush.png` | `src/assets/products/originals/4-metal-grooming-comb-original.png` and `src/assets/products/4-metal-grooming-comb.webp` | Preserve the original PNG and create a lossless ID-named WebP. |
| `src/assets/products/zoowil-red-nylon-foal-halter-pony-size.webp` | `src/assets/products/5-red-nylon-foal-halter.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/zoowil-horse-grooming-wooden-brush-red-bristles.webp` | `src/assets/products/6-wooden-horse-grooming-brush.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/horse-grooming-brush-showcase.webp` | `src/assets/products/7-textured-grip-horse-grooming-brush.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/red-horse-hay-net-showcase.webp` | `src/assets/products/8-red-nylon-hay-net.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/horse-hoof-pick-brush-showcase.webp` | `src/assets/products/9-hoof-pick-and-brush.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/white-flat-horse-lead-rope-showcase.webp` | `src/assets/products/10-white-flat-lunge-and-lead-rope.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/black-rubber-curry-comb-showcase.webp` | `src/assets/products/11-black-rubber-curry-comb.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/brown-leather-belt-showcase.webp` | `src/assets/products/12-brown-textured-leather-riding-belt.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/orange-horse-leg-wraps-showcase.webp` | `src/assets/products/13-orange-cotton-leg-wraps.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/burgundy-horse-saddle-pad-showcase.webp` | `src/assets/products/14-burgundy-equestrian-saddle-pad.webp` | Make the active photo easy to find by product ID. |
| `src/assets/products/red-horse-bell-boots-showcase.webp` | `src/assets/products/15-red-cotton-bell-boots.webp` | Make the active photo easy to find by product ID. |
| `logo.jpeg` | `src/assets/brand/logo-original.jpeg` | Retain the distinct source logo and clear the repository root. |

- Keep the active product photos directly in `src/assets/products/`. Product #26 continues to share product #3's image. The original PNG files go in `src/assets/products/originals/` and their lossless conversions carry the product IDs.
- Move direct product, category and hero imports into `src/data/productImages.js`. Keep the existing catalogue values and exports. Update references in the current photo inventory.
- Keep the site logo at `public/logo.jpeg`. The website and social preview metadata use this URL. The root logo file has different bytes and moves to `src/assets/brand/logo-original.jpeg` as a backup.
- Keep the shared placeholder inline and keep the eight existing category images used by ten categories. The studio script writes future previews in `src/assets/products/studio/`. Move approved storefront images into the main product folder when assigning them.
- Remove `src/assets/react.svg`, `src/assets/vite.svg` and `public/icons.svg` after checking runtime references. Keep the existing `App.css`, `ProductModal.css` and `Logo.jsx` in their matching folders.
- Update the root README with the product, photo and review workflows.

## Resulting source tree

~~~text
src/App.jsx
src/assets/brand/logo-original.jpeg
src/assets/categories/bridles-bits.webp
src/assets/categories/grooming-stable.webp
src/assets/categories/halters-leads.webp
src/assets/categories/harnesses.webp
src/assets/categories/horse-protection-rugs.webp
src/assets/categories/rider-apparel.webp
src/assets/categories/saddles-kathis.webp
src/assets/categories/stirrups-girths.webp
src/assets/hero/hero1.webp
src/assets/hero/hero2.webp
src/assets/hero/hero3.webp
src/assets/hero/hero4.webp
src/assets/products/1-oval-all-purpose-grooming-brush.webp
src/assets/products/10-white-flat-lunge-and-lead-rope.webp
src/assets/products/11-black-rubber-curry-comb.webp
src/assets/products/12-brown-textured-leather-riding-belt.webp
src/assets/products/13-orange-cotton-leg-wraps.webp
src/assets/products/14-burgundy-equestrian-saddle-pad.webp
src/assets/products/15-red-cotton-bell-boots.webp
src/assets/products/16-handwoven-cotton-nylon-lead-rope-with-metal-snap-hook.webp
src/assets/products/17-equestrian-body-protector-safety-vest.webp
src/assets/products/18-steel-horseshoes.webp
src/assets/products/19-fleece-lined-overreach-bell-boots-with-hook-and-loop-closure.webp
src/assets/products/2-black-riding-breeches.webp
src/assets/products/21-fleece-horse-leg-wraps-bandages.webp
src/assets/products/3-black-horse-hoof-boots.webp
src/assets/products/4-metal-grooming-comb.webp
src/assets/products/5-red-nylon-foal-halter.webp
src/assets/products/6-wooden-horse-grooming-brush.webp
src/assets/products/7-textured-grip-horse-grooming-brush.webp
src/assets/products/8-red-nylon-hay-net.webp
src/assets/products/9-hoof-pick-and-brush.webp
src/assets/products/originals/1-oval-all-purpose-grooming-brush-original.png
src/assets/products/originals/2-black-riding-breeches-original.png
src/assets/products/originals/4-metal-grooming-comb-original.png
src/assets/reviewers/portraits-1.webp
src/assets/reviewers/portraits-2.webp
src/assets/reviewers/portraits-3.webp
src/assets/reviewers/portraits-4.webp
src/assets/reviewers/portraits-5.webp
src/assets/reviewers/portraits-6.webp
src/components/catalogue/FeaturedCatalogue.jsx
src/components/catalogue/ProductCard.jsx
src/components/catalogue/ProductImage.jsx
src/components/catalogue/ProductModal.css
src/components/catalogue/QuickViewModal.jsx
src/components/catalogue/SearchOverlay.jsx
src/components/home/BestSellers.jsx
src/components/home/BrandHeritage.jsx
src/components/home/CategoryShowcase.jsx
src/components/home/Collections.jsx
src/components/home/HeroSlider.jsx
src/components/layout/CategoryLink.jsx
src/components/layout/Footer.jsx
src/components/layout/Header.jsx
src/components/layout/Logo.jsx
src/components/layout/MegaMenu.jsx
src/components/layout/MegaMenuColumn.jsx
src/components/layout/MobileMenu.jsx
src/components/layout/Navbar.jsx
src/components/layout/Navigation.css
src/components/pages/NotFoundPage.jsx
src/components/reviews/DemoReviews.jsx
src/components/reviews/ProductReviews.jsx
src/components/reviews/ReviewCard.css
src/components/reviews/ReviewCard.jsx
src/data/demoReviewProfiles.js
src/data/navigation.js
src/data/productImages.js
src/data/products.js
src/data/reviews.js
src/main.jsx
src/styles/App.css
src/styles/index.css
src/utils/dialogFocus.js
src/utils/pageMetadata.js
src/utils/smoothScroll.js
~~~

## Removals and retained files

- Removed `src/assets/react.svg`, `src/assets/vite.svg` and `public/icons.svg`. The following command returned no references in the runtime code, public files or maintenance guides before removal. Historical audits mention them by name.

  ~~~sh
  rg -n -F -e 'react.svg' -e 'vite.svg' -e 'icons.svg' src public index.html README.md scripts preview --glob '!*.svg'
  ~~~

- Kept `public/logo.jpeg` for the current site and its Open Graph preview. The former root JPEG has a different SHA-256 hash and is archived at `src/assets/brand/logo-original.jpeg`.
- Kept `App.css`, `ProductModal.css` and `Logo.jsx` in the requested feature folders. The import scan found no active imports for these files.
- The 108 products still have 21 photo assignments and 87 placeholders. There are 20 active product WebPs because products #3 and #26 share the existing hoof-boot photo.

## Verification

| Check | Result |
| --- | --- |
| Production build and lint | PASS. Vite emitted no build warnings. |
| Development at `http://localhost:5173/` | PASS. Homepage and product #19 loaded after refreshing the dev server. No app console warnings, errors or local HTTP failures during the check. |
| Desktop menu | PASS on the before and after builds. All ten chevrons opened on one click and all ten hover menus opened. |
| Catalogue and detail navigation | PASS on both builds. Category, subcategory, product details and Back kept their existing routes. |
| Search and filters | PASS on both builds. Search and Enter, ascending price sort, Under ?500, 55%+ Off, Clear Filters and Load More worked. |
| Hero, footer and mobile | PASS on both builds. Four hero slides, ten category cards, a footer catalogue link, mobile accordion navigation and branded invalid product and page routes worked. |
| Image rendering | PASS. Eight products were checked across cards, search and detail, including #22 and #75. Chrome decoded all 38 bundled WebPs, the public logo and favicon. Reviewer portraits loaded. |
| Original photo and CSS bytes | PASS. SHA-256 matched for 38 moved photo and stylesheet files. The three PNG originals were retained and all three WebP conversions matched the original RGBA pixels. The generated global stylesheet matches the before build byte for byte. |
| Catalogue data and reviews | PASS. The bodies of `products.js`, `navigation.js` and `reviews.js` matched the working-tree baseline byte for byte after imports were excluded. The staged data bodies also match `HEAD` byte for byte. |
| Git and runtime paths | PASS. Git detects 61 renames and three deliberate starter-file removals. The runtime reference scan found zero old paths for the moves checked. |
| README | PASS. The root guide covers setup, folders, product photos, reviews, build and release. |

The browser comparison used a saved copy of the production build from before this reorganization. The checks ran locally. The staged reorganization also passed the production build and lint in a separate checkout.

## Release

Suggested commit message

`ZoOwill: clean folder structure (assets/products, components by feature, data split) ? no behaviour change`

The five earlier studio photo additions and their catalogue assignments are available in the working tree for a separate photo update. The staged changes contain the reorganization.

Review the staged files, commit and push to GitHub. Check the Vercel deployment for that commit, redeploy if needed, and re-verify the live site.
