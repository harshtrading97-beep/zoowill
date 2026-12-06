# Deployment checklist

1. Run `npm run dev` and open [the local catalogue](http://localhost:5173/). Follow the browser checks in the [QA report](FINAL_QA_REPORT.md).
2. Run `npm run lint`, then `npm run build`. Run `npm run preview` to verify the production files locally.
3. Review `git diff --check` and the working tree. Run `git diff --name-status -- src/assets public/logo.jpeg logo.jpeg` to confirm the original image files are untouched.
4. Confirm the image assignments for #3 and #26. Supply missing photography using the [shoot list](MISSING_PRODUCT_IMAGES.csv) and [photo guide](CLIENT_PHOTOGRAPHY_GUIDE.md).
5. Confirm the Rider & Apparel group names, the legacy rating sources and the outstanding specifications in the [content audit](PRODUCT_CONTENT_AUDIT.md). Keep the demo review document outside the customer-facing catalogue.
6. Commit the reviewed changes and push the target branch. Suggested message `Polish ZoOwill catalogue content, navigation, and product presentation`.
7. Redeploy through the existing Vercel project. The Vite build writes the app, product pages, sitemap and error page to `dist/`. Vercel serves product pages at `/products/<id>`.
8. Check the live homepage, category navigation, direct product links, mobile navigation, contact links, `robots.txt` and `sitemap.xml`. Inspect the product title, canonical URL and share preview. [Live ZoOwill site](https://zoowill.com/)

The current task leaves committing, pushing and deploying with the project owner.
