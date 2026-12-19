# CameraBD — Electronics Affiliate Store

A responsive, static affiliate storefront built with plain HTML, CSS and JavaScript. It starts with three camera listings and sends visitors to the Star Tech product pages using the tracking links supplied for this site.

## Files

- `index.html` — page structure and content sections
- `styles.css` — responsive layout and visual styling
- `products.js` — product catalogue, image URLs, prices, product highlights and affiliate links
- `script.js` — product rendering, category filters, search and mobile navigation

## Run locally

Open `index.html` in a browser. No build step, framework, package installation or backend is required.

## Publish

Upload the folder to Netlify, or import the folder/repository into Vercel as a static site. There is no build command and the publish/output directory is the project root.

## Add another product

Open `products.js` and add another object inside the `PRODUCTS` array. Copy an existing product and update:

- `id` — unique product identifier
- `name`, `brand`, `categoryLabel`, `description`
- `category` — use `vlogging` or `action` for the current category filters
- `price` and optional `previousPrice` — numbers in BDT, without commas
- `image` and `imageAlt` — a publicly accessible product image URL and its description
- `highlights` — an array of short product highlights
- `link` — your Star Tech affiliate URL

The product cards and search will update automatically from this catalogue.

## Important notes

- This is an affiliate catalogue, not a direct checkout website. Purchases are completed on Star Tech.
- The prices in `products.js` are the prices verified when this starter website was prepared. Update them when needed; the retailer's product page remains the source for current prices, stock and terms.
- Product photos are loaded from public product-image URLs. For long-term reliability, replace them with image files you are permitted to use and host in your own `assets/` folder.
- The site includes a general affiliate disclosure in the footer. Update it to match the terms of your affiliate arrangement.
