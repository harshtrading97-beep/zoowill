# Initial catalogue audit

Baseline inspected in the local React/Vite project with a clean Git working tree. The browser checks used the local Vite server and Chrome. The production build and lint passed. Vite flagged a 703.38 kB JavaScript chunk (189.78 kB gzip).

| Category | Primary products | Products shown, including cross-listings |
| --- | ---: | ---: |
| Saddles & Kathis | 9 | 9 |
| Harnesses | 2 | 2 |
| Bridles & Bits | 14 | 16 |
| Halters & Leads | 17 | 17 |
| Stirrups & Girths | 18 | 18 |
| Horsewear | 14 | 21 |
| Protective Gear | 10 | 10 |
| Health Supplies | 1 | 12 |
| Grooming & Stable | 21 | 21 |
| Rider & Apparel | 2 | 8 |
| **Total** | **108** | **134** |

- **Photos** — 92 baseline placeholders, covering IDs 16–108 except #26. See the [client photo checklist](MISSING_PRODUCT_IMAGES.csv) for product IDs, full names, categories, ASINs, URLs and filenames. #22 (B0H2WWPX6G) and #75 (B0GK2PQP1K) have no dedicated photos in the supplied files. The current #75 product card and detail data both resolve to the placeholder. The previously reported card discrepancy could not be reproduced in the current checkout. The shared hoof-boot artwork served #3 and #26.
- **Assets** — product media is distinct from hero and category artwork. The burgundy pad artwork includes a saddle as a prop. It cannot establish the identity of #75. The bridle category image likewise cannot establish #22. The catalogue images used inconsistent crops and proportions. Several client-supplied product images are collages with inset photos, and three PNGs total 2.18 MB. The image add-on freezes these files and their mappings. The React and Vite logos and public icon sprite have no source references. A second logo JPEG exists at the repository root. See the [108-row image audit](PRODUCT_IMAGE_AUDIT.md).
- **Product content** — IDs 1–4 have one-line descriptions. IDs 5–108 lack descriptions, and all 108 lack dedicated captions. Each product has four recorded specification statements. Some statements make stronger safety, efficacy, certification-adjacent or performance claims than the evidence supports, especially on rider protective equipment, bitting and hoof care.
- **Reviews** — zero published written reviews. The file contains a commented schema example. All 108 records have positive aggregate scores and counts, including 90 at exactly 4.8. The repository supplies no source, collection date or evidence for those aggregates. The detail code labels stored counts as Amazon ratings and would substitute a local average as soon as a written review was entered.
- **Rider & Apparel** — eight cross-listed or primary products. Proposed groups are Riding Breeches & Belts (#2, #12), Body Protectors & Safety Vests (#17, #46, #76), Riding Helmets (#59), and Spurs & Riding Accessories (#50, #77). The baseline menu and chip list had no groups.
- **Amazon** — 108 URLs use the expected HTTPS `/dp/<ASIN>` format and match their stored ASINs. There are no missing or duplicate ASINs. Storefront identity, current item details and availability require independent confirmation.
- **Navigation and layout** — a root load with a stale session filter opened Rider & Apparel with eight products. The captured home at all eight requested widths had no document-level horizontal overflow. Product overlays exposed the page and product H1 together. Listing, featured and result thumbnails used different crops. Product details included generic manufacturing assurances on unrelated items. Mobile controls and anchored landings required interaction testing.
- **SEO and accessibility** — the base HTML had a title and description. Client routes set titles but lacked route descriptions. The project lacked canonical, Open Graph, robots and sitemap files. Hash routes serve one HTML document, so crawlers and social preview parsers have limited product visibility. [Google JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- **Lenis** — installed and initialized by `App.jsx` through `src/utils/smoothScroll.js`. Chrome showed no runtime exception or error in the initial smoke checks. The catalogue can schedule multiple scroll operations when returning from a direct catalogue load into a product and back.

## Implementation plan

1. Check supplied product artwork against the available product references and log gaps.
2. Use a shared square, contain-fit product image with the existing fallback.
3. Write and verify a description and caption for every ID.
4. Prepare client-only review drafts and gate public aggregates on source confirmation.
5. Complete Rider & Apparel menus, chips and breadcrumbs.
6. Preserve cross-listing and explain counts. Fix home reset and restore product return state.
7. Refine catalogue, search and product detail layouts and keyboard behavior.
8. Add frontend metadata and reduce image and JavaScript loading costs.
9. Test the local app across eight viewports and document remaining client requirements.
