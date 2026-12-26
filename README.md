# TheWatchgirl Brand website

The shop and education site for TheWatchgirl Brand. Plain HTML, CSS and JavaScript, so it runs on GitHub Pages now and on Vercel later with no build step.

## Where to change things

| What | File |
| --- | --- |
| WhatsApp number, catalog link, TikTok/Instagram | `js/config.js` |
| Hero background photos, the four collections, shop items and their codes, carousels, answered questions | `js/content.js` |
| Hero photos | `images/hero/` (see the README there) |
| Carousel slide images | `images/carousels/` (see the README there) |
| Product photos | `images/products/` |
| Colours and fonts | top of `css/styles.css` (brand slate `#28353E`, gold `#C9A45C`) |

## Questions and answers

Clients fill in the "Ask Watch Girl" form; it opens WhatsApp with their question ready to send to the brand's number. To publish an answer, add it to `TWG_QA` in `js/content.js`.

## Product codes

Every product in `TWG_PRODUCTS` has a `code` (e.g. `TWB-W01`). Clients tap the code to copy it, or tap "Ask about this" to fill it into the Ask Watch Girl form. The code and product name arrive in the WhatsApp message. Suggested pattern: W for watches, M for moissanite accessories, E for eyewear, B for watch boxes.

## Collections

"Explore all our collections" opens the four options in `TWG_COLLECTIONS`. Each opens the shop filtered to that collection, and has its own link: `#shop-watches`, `#shop-moissanite`, `#shop-eyewear`, `#shop-boxes`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Hosting

- **GitHub Pages:** Settings > Pages > Deploy from a branch > `main` / root. (On a free GitHub plan the repository must be public.)
- **Vercel:** import the repository; framework preset "Other", no build command, output directory `.`.

## Meet the Watch Girl page

A fun personal page about Moyinoluwa lives in `me/index.html`. On GitHub Pages it opens at `/me/` beside the shop.

## Design notes

Polished with the Unslop method (unslop by Damir Sokolovsky, @heydamir, CC BY 4.0): slate surfaces, warm paper sections, gold used sparingly, a 4px spacing grid, and a gold-and-cream watch drawn in code as the hero visual. The small minute-track mark before each section label is the site's signature detail.
