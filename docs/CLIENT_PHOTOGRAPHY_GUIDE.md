# ZoOwill product photography brief

Use the [client shoot list](MISSING_PRODUCT_IMAGES.csv) to match each photograph to a product ID and ASIN. Supply an authorized, current photograph of the exact item and colour shown on that row. For listings with size-specific packaging or dimensions, photograph the specified size. Label extra angles and variant photos separately.

## Main product image

- Use a square frame of at least **1,000 × 1,000 pixels**.
- Use a plain white or light neutral background.
- Light the product brightly and evenly so dark details and texture remain visible.
- Centre the product with an even margin. Include all visible parts, especially buckles, straps, handles and closures.
- Keep colours accurate. Check brown and black leather, hardware finishes and fabric colours under neutral light.
- Remove watermarks, captions, banners, distracting objects and styling props.
- Show exactly what is included. Photograph both pieces of a pair together and show a single item for listings sold individually.

## Detail photographs

Supply a second angle for hard-to-see construction details when available. Use an underside view for saddles and pads, a close-up for fittings and closures, or a side view for helmet and vest construction. Send size charts and safety documentation separately so the catalogue can present them as readable text.

Use the expected WebP filename from the shoot list and keep the original full-resolution photograph for future use. The site maintainer can import the approved file into `src/data/products.js` and update the product’s `image` field. The card, search result and detail views will then use the same file.
