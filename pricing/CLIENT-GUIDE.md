# Publish Zoowill catalogue prices

**Edit the workbook.** Download the latest [Zoowill pricing workbook](./Zoowill-Prices.xlsx) from the review branch. Open **Product Prices** in Excel. The protected columns identify each product and its storefront page. Edit the shaded cells. Enter the exact catalogue price in each currency. Keep extra decimal places when supplied. The storefront rounds amounts for display.

**Choose the destination.** Paste the complete approved HTTPS purchase link and its seller name in the matching currency columns. Preserve existing INR affiliate links when changing prices. A blank price with a link displays “Check price at [seller]”. A blank link displays “Ask for buying options” and includes the product and currency in a WhatsApp enquiry. Leave both regional link fields empty until a seller is approved.

**Publish a preview.** Save as `Zoowill-Prices.xlsx`. Using your repository account, open [Upload files on the pricing preview branch](https://github.com/harshtrading97-beep/zoowill/upload/preview/regional-pricing/pricing). Drop the workbook in the upload area, choose **Commit changes** to the displayed `preview/regional-pricing` branch, and enter “Publish price updates” as the message. This upload is the Publish action. The connected Vercel project validates the workbook and builds the storefront automatically.

**Check the result.** Open the Vercel check on your commit. **Ready** means the preview is available. Choose **Visit** and check an edited product. **Error** means the update failed. Open **Build Logs** for the sheet address, column and explanation, correct the workbook, and repeat the upload. The last successful deployment continues serving during a failed build. A signed-in Vercel team member can access protected previews.

**Approval.** Share the preview with the reviewer. Production promotion is a separate decision for the site owner after approval. No code, exchange-rate calculations or deployment credentials are needed in the workbook.
