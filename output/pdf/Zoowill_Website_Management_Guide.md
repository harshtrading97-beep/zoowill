# Zoowill Website Management Guide

Product listings, prices and buying links

A step-by-step guide for the Zoowill catalogue team.

Verified against the catalogue project and pricing workbook on 10 December 2026.

<!-- page: quick-start -->
<a id="quick-start"></a>

## Quick Start

> **Client can do this** · Edit the pricing workbook and check the website. Send product, photo and category changes to your developer.

<!-- flow -->
1. **Open** the Excel workbook or a change note.
2. **Add or edit** prices in Excel, or write the product changes in your note.
3. **Check** the product ID, values and attachments.
4. **Send** the saved workbook or note to the person who publishes the site.
5. **Verify** the preview, then check the public site after release.
<!-- /flow -->

### What you need

- **Microsoft Excel** and the latest **Zoowill-Prices.xlsx** from your site contact. Use the **Product Prices** tab.
- **A web browser** on a phone and computer. [Open Zoowill](https://zoowill.com/) and keep the **Product Link** or SKU handy.
- **Your site owner or developer's contact details.** The site owner can confirm who can upload changes and who can view the review preview. Protected previews require an authorized Vercel account. Ask for screenshots or a walkthrough if you lack access.

### What you can use today

| Workflow | Status | How it works |
| --- | --- | --- |
| Price and seller edits in Excel | Available now | Edit the shaded cells and save a copy for review. |
| Currency and language selectors | Available now | Look in the site header or at the top of a product page. |
| Seller links for INR, USD and EUR | Available now | The chosen currency selects an offer. Delivery-country selection is unavailable. |
| Browser upload and protected preview | Needs one-time setup | Use the documented preview workflow once the owner confirms your account access. |
| Google Sheet connection | Needs one-time setup | A live connection would require new development. Use Excel today. |
| Excel-to-JSON import and translations | Developer only | The build runs the import and translation steps. |
| Products, photos, categories and production release | Developer only | Send a change request. The site owner approves the public release. |

**Saving in Excel leaves the website as it is.** A successful new build and a release to the public site are needed for customers to see changes.

<!-- page: contents -->
## Contents

- [Quick Start](#quick-start)
- [1. Add a product](#add-product)
- [2. Manage existing products](#manage-products)
- [3. Categories and subcategories](#categories)
- [4. Images and product options](#images)
- [5. Prices, buying links and languages](#offers)
- [6. Publish and verify](#publish)
- [7. Troubleshooting](#troubleshooting)
- [Appendix. Which file does what?](#reference)

### Find the two selectors

![Annotated screenshot of product 1 in the local Zoowill build. Callout 1 points to the currency selector marked INR. Callout 2 points to the language selector marked EN.](Zoowill_Storefront_Reference.png)

**1. Currency** changes the shown amount and the offer used for buying. **2. Language** changes the page text. The screenshot shows the local preview build of the existing Oval Soft-Bristle Grooming Brush with Hand Strap, product ID **1**.

<!-- page: add-product -->
<a id="add-product"></a>

## 1. Add a product

> **Ask developer** · Send new product details in a message or document.

### 1. Fill in a product note

**Practice only. Never add this example to the workbook, preview or public site.** Use these fields in a message to your developer when adding a real product.

| What to send | Practice example |
| --- | --- |
| ID and SKU · Needed | ID assigned by the developer. SKU for this exercise only: **PRACTICE-ONLY**. |
| Name · Needed | Soft Navy Grooming Brush with Hand Strap |
| English description · Needed | Use this brush to sweep loose dust off a horse's coat. Slip your hand under the strap to hold it. |
| Category · Needed | **Grooming & Stable**. Add **Grooming Tools → Grooming Brushes** as the subcategory if it fits. |
| Prices · Optional | INR 350. Leave USD and EUR blank until approved. |
| Main photo · Needed | Attach an approved square photo of the exact brush. Agree on a placeholder if the photo is pending. |
| Alt text · Needed | Oval navy brush with pale bristles and a navy hand strap. |
| Caption · Recommended | Soft coat brush with an adjustable strap. |
| Specs · Optional | Material: nylon bristles. Size: 20 × 9 × 5 cm. Colour: navy. Pack: 1 brush. |
| Variants and stock · Optional notes | One fixed size and colour. Ask to confirm availability. The site has no stock or variant controls. |
| Offer link · Optional | Leave blank here. For a real offer, send the seller, full link, currency and delivery countries. |

For a real item, send the SKU (your stock code), Amazon listing and ASIN (Amazon's product ID).

### 2. Let the developer assign the ID

The developer uses the next unused ID and checks that the SKU is unique. Reusing an ID can send an old product link to the wrong item and mix up pricing. **New Arrivals** shows the 12 highest IDs, highest first.

### 3. Check the real product in preview

Open **Browse catalogue**, choose **All Products** and find the card. Check the chosen category and subcategory. Use the top search icon to look up the SKU. Open the result and check the photo, copy, price and button. Open the direct link from the developer in a fresh tab. Report any failed check with the ID and a screenshot.

<!-- page: manage-products -->
<a id="manage-products"></a>

## 2. Manage existing products

### 1. Find the right product

- **By ID in Excel.** Open **Product Prices**. Click the **B** column letter above **Product ID**. Press **Ctrl + F**, type the ID and choose **Options >> → Match entire cell contents → Find Next**. Close **Find and Replace**. Compare **Product Name** and **Product Link** on that row.
- **By SKU on Zoowill.** Click the top search icon, type the full SKU and open the result. For example, **ZW-GS-001** opens the Oval Soft-Bristle Grooming Brush with Hand Strap. The number at the end of its product address is the ID. Use that number in Excel. The workbook has no SKU column.

### 2. Make or request the change

| Change | Where to go and what to enter | What to check |
| --- | --- | --- |
| Price | **Client can do this.** In Excel, edit the **Price** cell for the right currency. | In preview, choose that currency and compare the displayed amount. |
| Seller link | **Client can do this.** Update both **Buy URL** and **Seller** for the correct currency. | Open **View on [seller]**. Check the exact item and delivery country. |
| Photo or description | **Ask developer.** Send the ID, SKU, page link and new photo or approved English copy. | Check the picture on the card and detail page. Check the caption and description on the detail page. |
| Move to another category | **Ask developer.** Give the old and new category and subcategory. Say if the old category should still show it. | Check both category views and open the original product link. |
| Hide, restore or discontinue | **Ask developer.** There is no product visibility or stock switch. Give the ID, reason, date and desired message or replacement. | Check the original address and any remaining buying links. |

### 3. Change several prices in one workbook

**Practice amounts only.** The checked workbook has ID **1** at INR **214** and ID **2** at INR **999**. On a local copy, find ID **1** and enter **229** in **Price (INR)**, then find ID **2** and enter **1049** in the same column on its row. Leave the IDs, names, product links and other price and seller cells as supplied. Save the copy. For real changes, send the approved workbook and list the edited IDs and currencies. Keep the practice copy local.

> **Keep a discontinued item's address.** Ask the developer to keep the ID and page, add an approved discontinued message and remove obsolete offers. Clearing a seller link alone sends buyers to **Ask for buying options**. It leaves the product visible. To restore the offer, send the same ID and the newly approved prices and links.

<!-- page: categories -->
<a id="categories"></a>

## 3. Categories and subcategories

> **Ask developer** · You can browse categories on the website. Changes to the menu and category assignments go through the developer.

A **category** is a main group. A **subcategory** narrows that group. On the Zoowill catalogue, choose **Grooming & Stable**, then **Grooming Tools**, then **Grooming Brushes**. Product **1**, the oval soft-bristle brush, appears there.

### 1. Send one clear request

| Request | What to send the developer | What success looks like |
| --- | --- | --- |
| Create | Display name, where it belongs, desired order and the IDs of the first products. | The new group is in the right place and shows the intended items. |
| Rename | Current label, current link and new display name. Ask to keep the existing link. | The new name shows, and the old shared link still opens the group. |
| Reorder | The full order you want and where it should change, such as the desktop menu, mobile menu or catalogue filters. | The approved order appears in those places. |
| Hide or restore | Which menu or filter should show the group, and whether saved links should still work. Some subcategory entries can be hidden by the developer. A main category has no simple hide switch. | The group shows in the agreed places and saved links behave as agreed. |
| Move a group or assign products | Old parent, new parent, product IDs and which old or additional categories should still include each item. | The right products appear in the new group and the intended old groups. |

### 2. Check what buyers will see

Open the menu and the catalogue filters on a phone and computer. Click the group, check the available subcategories, and open one product. Send the developer the menu label, page link and screenshot if anything is missing or out of order.

### 3. Keep links safe

Display text can change while the website address stays the same. A **slug** is the part of a saved category link that identifies the group. Send slug changes and removal of any group with products to the developer so they can check old links, move assignments and test the result.

A main category can stay in the catalogue list when empty. Empty subcategories usually stay out of the menus and filter choices. Opening a recognized, empty group can show **No Matching Products Found**. Some subcategories set up for future items show **Coming Soon**. A removed or unknown link can show **Category or Subcategory Not Found**.

<!-- page: images -->
<a id="images"></a>

## 4. Images and product options

### 1. Send the photo to your developer

> **Ask developer** · There is no client photo uploader. Send the original file and instructions in your usual change request.

1. Name the product and give its **ID, SKU and product link**. State **replace main photo** or **add the first photo**.
2. Attach a square **JPG or PNG** at least **1,000 × 1,000 pixels**. Use a light background and show the whole item clearly in the correct colour. Keep the original. The developer uses **WebP** on the site and can prepare a **1,200 × 1,200** review version.
3. Once the ID is confirmed, use a name like `1-oval-grooming-brush.jpg` for the handoff. Start with the ID and use lowercase words and hyphens. The active site photo uses the corresponding `.webp` naming pattern.
4. Give a short **caption** for shoppers and **alt text** describing what is visible for someone who cannot see the photo. Example alt text for product 1: “Oval green grooming brush with soft bristles and an adjustable hand strap.”
5. Approve the new main image in preview. Check the catalogue card, top search result and product page on desktop and phone. If the old image or a placeholder appears, send the product link and the exact photo file name.

The catalogue uses one main image per product. Send extra angles clearly labelled for review. There is no gallery or gallery order on the current product detail page. A pending or unavailable image can display **Image Coming Soon**.

### 2. Describe the size and colour you actually sell

| What you sell | What to send for the listing |
| --- | --- |
| One fixed item | Give the material, colour, dimensions and pack size under **Key features & specifications**. For example, product **3** is a **Medium** hoof boot sold as **1 boot**. |
| A real size or colour choice | Send only confirmed options, their measurements or photos and the seller page that offers them. The site can show fit notes or a size chart, but buyers cannot select a catalogue variant. Ask the developer if separate listings are needed. |
| A size or colour you cannot confirm | Leave the choice out. Send an enquiry note if shoppers need help checking fit or availability. |

The detail page says **Availability on enquiry**. Confirm stock, delivery and final price with the seller or your Zoowill contact.

<!-- page: offers -->
<a id="offers"></a>

## 5. Prices, buying links and languages

### 1. Edit the correct cells in Product Prices

Open **Zoowill-Prices.xlsx** in Excel. Row **7** has the headers. Find the product ID first. Type an approved number without a currency symbol, or leave the price blank. Keep the decimals you were given. The site rounds for display. It uses the three amounts entered in the workbook.

| Columns | Exact headers | What to do |
| --- | --- | --- |
| B-D | Product ID · Product Name · Product Link | Protected reference cells. **Product Link** opens the Zoowill detail page. Use the **Buy URL** cells for the seller. |
| E-G | Price (INR) · Price (USD) · Price (EUR) | Enter the approved catalogue amount in the matching currency. |
| H-I | Buy URL (INR) · Seller (INR) | Keep the existing India offer if you only changed prices. |
| J-K | Buy URL (USD) · Seller (USD) | Enter an approved seller pair if one is available. |
| L-M | Buy URL (EUR) · Seller (EUR) | Enter an approved seller pair if one is available. |

### 2. Check the seller and delivery country

Get the seller name and full approved external **HTTPS** product link. Confirm where that seller delivers, then fill the **Buy URL** and **Seller** pair for the agreed currency. Keep both cells blank if no seller is approved. The checked workbook has INR seller links and blank USD and EUR seller cells.

- A link makes the button say **View on [seller]**. If the price is blank, the amount area says **Check price at [seller]**.
- With no link, **Ask for buying options** opens a WhatsApp enquiry with the product and currency. If the price is also blank, the amount area says **Price on enquiry**.
- The **INR / USD / EUR** control selects both the amount and the matching seller offer. Buyers do not select a delivery country on Zoowill. Confirm the delivery country on the seller site. Send country-specific routing requests to the developer.

### 3. Check page language separately

Send new English product or category copy to your developer. Russian, German and French are generated during the build when English is added or changed. Missing translated text falls back to English. Reviews stay in their original language.

On the preview, click the globe beside **EN**. Open **RU**, **DE** and **FR** in turn. Check names, units, descriptions, captions, menus and buying-button text. Confirm the product link and selected currency still work. Send the developer the language, page link, English line and your approved correction if anything reads wrong.

<!-- page: publish -->
<a id="publish"></a>

## 6. Publish and verify

### 1. Save and send for review

In Excel, use **File → Save As** or **Save a Copy**. Keep the original and name your update **Zoowill-Prices.xlsx**. Send the publisher the workbook, edited IDs, currencies and old and new values. For content edits, send the approved wording, image and links.

### 2. Build the preview and approve it

**Needs one-time setup for direct upload.** The owner confirms who can upload and view the protected preview. Ask the publisher to take these steps if you lack access.

1. The authorized uploader opens the owner's workbook upload page. It is documented in **pricing/CLIENT-GUIDE.md**. Drop in **Zoowill-Prices.xlsx**. Select **Commit changes** for **preview/regional-pricing**, enter **Publish price updates**, then confirm. This sends the workbook into the preview build.
2. Open the Vercel check for that update. **Ready** means the preview is built. Select **Visit**. If it shows **Error**, the publisher opens **Build Logs** and checks the cell and column listed. Fix the Excel copy and repeat the upload. A failed build leaves the prior successful site in place.
3. For content edits, the developer makes the changes and checks a preview build. Review the preview and send approval or corrections to the owner. Use the preview the owner shares. Preview access stays under the owner's control.

### 3. Release and check the public site

**Developer only.** After approval the owner or authorized developer releases to production. The repository's release notes use **main** and the matching Vercel deployment. Ask the publisher to confirm it is serving the public domain. A preview marked **Ready** confirms the preview only.

| Check on phone and computer | Pass when |
| --- | --- |
| Page and photo | The direct detail page opens and the correct photo loads on both the card and detail page. |
| Category and search | The item appears in the expected category and subcategory. Its full SKU finds it in top search. |
| Price and language | Each selected currency shows the approved amount or enquiry message. Translated text looks right. |
| Buying button | The seller page opens for the exact item and delivers to the intended country, or the expected WhatsApp enquiry opens. |

After release, open **zoowill.com** in a private browser tab and repeat the checks. For a preview mistake, send a corrected workbook or note. For a live mistake, send the link, wrong value, expected value and release time. Ask the owner to correct it or restore the last good release. The developer also fixes the source.

<!-- page: troubleshooting -->
<a id="troubleshooting"></a>

## 7. Troubleshooting

| Problem | What to check | Who can fix it |
| --- | --- | --- |
| Product does not appear | Click **All Products**, clear the search and filters, then search by full SKU. Try the direct product link on the correct site. | You can reset filters. The developer checks the listing and its release. |
| Photo is missing or wrong | Compare the catalogue card and detail page with the approved photo. Note if you see **Image Coming Soon**. | Send the ID, file and screenshot to the developer. |
| Wrong price or currency | Choose **INR**, **USD** or **EUR** and compare the same column on the right workbook row. Allow for display rounding. | You can correct the workbook. The publisher builds and releases it. |
| Seller link is broken | Check the currency, seller name and full HTTPS link. Test the destination and delivery country. Look for **Ask for buying options** if the link is blank. | You can prepare a corrected workbook after seller approval. The publisher releases it. |
| Product is in the wrong category | Open the expected category and subcategory with filters cleared. See if it also appears in a second category. | Send the old and desired group names and the ID to the developer. |
| Translation is missing or wrong | Choose the language from the globe. Record the line that is wrong or still English. | Send the language, link, English line and approved wording to the developer. |
| Published change is missing | Check whether you opened the preview or the public site. Try a private tab and ask which deployment is serving the public domain. | The publisher checks **Ready**, **Build Logs**, target branch and production release. |

### What to include when you ask for help

1. **Page and product** · Public or preview, product link, ID and SKU.
2. **What you saw** · Screenshot, phone or computer, selected currency and language.
3. **What you expected** · Approved amount, wording, image, category or seller and delivery country. Include the saved workbook for price or offer issues.

<!-- page: reference -->
<a id="reference"></a>

## Appendix. Which file does what?

**For the site owner and developer.** Client edits are limited to the shaded workbook cells. Leave the other files in these tables to the developer and build.

### Catalogue, photos and prices

| File or folder | Role | Editor and effect |
| --- | --- | --- |
| `src/data/products.js` | Source. Product IDs, SKUs, English name, description, caption, image alt, specifications, fit notes, size guides, category membership and main image. Also legacy INR, MRP, discount, ASIN and Amazon URL. | Developer. Edit the record and coordinate its workbook row. Legacy INR can gate MRP and discount display. The SEO build validates unique ID, SKU and ASIN, nonblank name and alt text, and a valid Amazon URL. |
| `src/data/navigation.js` | Source. Category and subcategory labels, IDs, menu groups, visibility of some entries, filter URLs and some direct product menu links. | Developer. Check compatibility category labels and homepage showcases in `src/data/products.js` as well as navigation consumers. Keep stable IDs and test old links. |
| `src/data/catalogueSearch.js` | Source code. Matches SKU, ASIN and catalogue text for search. | Developer. Verify after assignment or copy changes. Product IDs identify the URL and workbook row. |
| `src/assets/products/` and `src/data/productImages.js` | Source. Active WebP images and the named imports tying them to products. Other site art lives under `src/assets/categories/` and `src/assets/hero/`. | Developer. Replace the approved image and update its import and product assignment as needed. |
| `src/assets/products/originals/`, `scripts/prepare-studio-image.py` and `preview/studio-images/` | Original PNG backups, photo preparation script and local approval references. The script can generate candidates under `src/assets/products/studio/` and before/after previews. | Developer. Approve the candidate before linking it as an active photo. |
| `pricing/Zoowill-Prices.xlsx` · **Product Prices** | Build input. Prices and seller URLs/names for all three currencies, keyed by the protected Product ID. | Client edits shaded offer cells. Developer adds product rows and preserves headers. The importer requires one row for each catalogue ID and a matching Zoowill detail URL. |
| `scripts/import-pricing.js` → `src/data/pricing.json` | Importer source → generated runtime offers. `src/utils/pricing.js` formats and selects the stored offer by ID and currency. | Developer maintains importer and offer logic. Build regenerates JSON. The import rejects duplicate, unknown and missing IDs, invalid price cells, bad seller URLs and links without seller names. |

**Workbook basis.** `ZoOwill_Product_Pricing updated.xlsx` has six reference and price columns on **Product Prices**. All 108 products' prices match the build workbook. The repository copy adds six seller columns and is the file the standard build imports. The checked import reproduces the current pricing JSON.

<!-- page: release-reference -->
## Which file does what? continued

### Languages and release

The checked branch is `preview/regional-pricing`. The public site served both selectors' code when checked. Confirm the intended release in Vercel.

| File or folder | Role | Editor and effect |
| --- | --- | --- |
| `src/locales/en.json`, `src/locales/content.js` | Source. English site labels and the text-selection rules for translating product, navigation and specification copy. | Developer. Keep message keys and variables intact. English product copy and navigation copy come from their catalogue source files. |
| `src/locales/glossary.json` and `src/locales/overrides.json` | Source. Protected names and approved locale corrections. | Developer. An override needs the matching current English source and protected values. |
| `scripts/translate.js`, `scripts/translation-*.js`, `src/locales/seed-cache.json` | Translation build code and generated seed cache checked into the repo. | Developer maintains the code. The translation task can refresh the seed. Changed English is translated at build time using cache and local models by default or a configured cloud provider. |
| `src/locales/generated/`, `.translation-cache/report.json` | Generated RU, DE and FR dictionaries and local translation diagnostics. | Build writes these. Developer checks locale and content key in the report or Vercel **Build Logs**. Missing entries fall back to English. |
| `src/locales/LanguageProvider.jsx`, `src/components/layout/LanguageSelector.jsx`, `src/components/layout/CurrencySelector.jsx` | Source code for locale loading and the buyer controls. The browser stores language and currency preferences separately. | Developer. Test both selectors on the homepage and a product. |
| `package.json`, `vite.config.js`, `scripts/catalogue-seo.js`, `vercel.json` | Build and deployment source. `npm run build` imports pricing, translates copy and builds with Vite. The SEO plugin makes product pages, sitemap and responsive images. Vercel uses the same build command and clean URLs. | Developer. Validate and preview output. Site owner approves release to the existing production project. |
| `dist/` | Generated site, including `products/<id>.html`, `sitemap.xml`, `404.html` and bundled assets. | Build writes these. Publish a reviewed build from source. |
| `README.md`, `pricing/CLIENT-GUIDE.md` | Project instructions for build and release, translation and authorized preview workbook upload. | Developer or owner updates documentation if the approved workflow changes. |

### What to hand off for work beyond Excel

For **country-based routing**, send the approved seller URLs and delivery countries. For a **Google Sheet connection**, send the intended sheet owner and who needs to edit or approve prices. The developer checks how to implement the request.
