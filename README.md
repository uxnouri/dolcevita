# Dolce Vita Design

Fast, trilingual (French / English / Arabic) static website for **Dolce Vita Design**, Marrakech. It replaces the old WordPress/WooCommerce site at dolcevitadesign.ma.

- **Astro 7** (static output, zero framework JS)
- **Tailwind CSS 4**
- **Lucide** icons (`@lucide/astro`, rendered to inline SVG at build time)
- Images optimised at build time to responsive WebP (`astro:assets` + sharp)
- Arabic is fully right-to-left, set in Cairo (loaded only when Arabic text is on the page)
- About 1 KB of JavaScript per page: native `<dialog>`, `IntersectionObserver`, `localStorage`

## Commands

Node isn't required. Everything runs with [Bun](https://bun.sh).

| Command | What it does |
| --- | --- |
| `bun install` | Install dependencies |
| `bun run dev` | Dev server at `http://localhost:4321` |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Serve the built `dist/` locally |
| `bun run check` | Type-check the site |

If a command complains about Node, prefix it with `bun --bun`, e.g. `bun --bun astro build`.

## Deploy to Hostinger

1. `bun run build`
2. In hPanel → **File Manager** → `public_html/`, delete the old WordPress files (keep a backup first).
3. Upload the **contents** of `dist/`, including the hidden `.htaccess` file.

`.htaccess` (source: `public/.htaccess`) handles HTTPS, `www` → bare domain, long-term caching of hashed assets, compression, the 404 page, and **301 redirects from every old WordPress URL** (`/product/…`, `/product-category/…`, `/shop/`, old blog URLs, etc.), so existing Google rankings carry over.

## URLs

French is the default language at the root; English lives under `/en/` and Arabic under `/ar/`. The language menu in the header (and in the mobile menu) always links to the same page in the other languages.

| Page | French | English | Arabic |
| --- | --- | --- | --- |
| Home | `/` | `/en/` | `/ar/` |
| Shop | `/boutique/` | `/en/shop/` | `/ar/shop/` |
| Category | `/categorie/<slug>/` | `/en/category/<slug>/` | `/ar/category/<slug>/` |
| Product | `/produit/<slug>/` | `/en/product/<slug>/` | `/ar/product/<slug>/` |
| Journal | `/blog/` | `/en/blog/` | `/ar/blog/` |
| Services | `/services/` | `/en/services/` | `/ar/services/` |
| Professionals (hotels, riads, restaurants) | `/professionnels/` | `/en/hospitality/` | `/ar/hospitality/` |
| About | `/a-propos/` | `/en/about/` | `/ar/about/` |
| Contact | `/contact/` | `/en/contact/` | `/ar/contact/` |

When styling, use logical Tailwind classes (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`) instead of left/right ones so Arabic mirrors correctly, and add `class="flip-rtl"` to directional icons (arrows, chevrons).

## Where to edit things

| What | File |
| --- | --- |
| Phone numbers, WhatsApp number, email, address, map link, opening hours, Instagram, Facebook, TikTok, currency | `src/lib/site.ts` |
| All interface text (FR + EN + AR) | `src/i18n/index.ts` |
| Products (name, price, images, categories, colours) | `src/data/products.json` |
| Product descriptions (FR + EN + AR, by product slug) | `src/lib/descriptions.ts` |
| Category, colour and style names per language, home page featured products | `src/lib/catalog.ts` |
| Search synonyms (French/Arabic words → English product names) | `src/lib/search.ts` |
| Category intro, search description and FAQ (Canapés, Fauteuils, Tables basses) | `src/lib/category-content.ts` |
| Professionals page (hotels, riads, restaurants: text, FAQ, pieces shown) | `src/lib/pro.ts` |
| Journal articles (title, description, text, FAQ in FR + EN + AR; cover in `src/assets/blog/`) | `src/lib/articles/part-*.ts` (format: `src/lib/articles/types.ts`) |
| Colours, fonts, motion curves | `src/styles/global.css` (`@theme`) |
| Images | `src/assets/{products,site,blog,categories}/` |

## Catalogue and services

The shop is organised in the client's 12 categories, in this order: Lits, Tables de chevet, Tables basses, Canapés, Rideaux, Poufs, Meubles TV, Commodes, Miroirs, Chaises, Fauteuils, Tables à manger (names in all three languages and icons: `src/lib/catalog.ts`, `src/components/CategoryIcon.astro`).

The products are the client's own (68 products, 100 photos: 40 from November 2026, 28 added in December 2026 directly in `products.json`, not through the import script). Each one in `src/data/products.json` has:

| Field | Meaning |
| --- | --- |
| `name` | `{ "fr", "en", "ar" }` |
| `price` | Dirhams, or `null` to show "Prix sur demande" (and "Sur devis" as the cart total) |
| `regularPrice` | Old price, struck through only when higher than `price` |
| `categories` | Category slugs (`lits`, `tables-de-chevet`, `tables-basses`, `canapes`, `rideaux`, `poufs`, `meubles-tv`, `commodes`, `miroirs`, `chaises`, `fauteuils`, `tables-a-manger`); empty = hidden |
| `images` | Files in `src/assets/products/`, gallery order |
| `colors` + `colorImages` | Colour variants: each colour (English key, translated in `src/lib/catalog.ts`) and the index of its photo. Shoppers pick a colour chip; it switches the photo and goes into the cart and WhatsApp message |

- Each product's description (product page, Google snippet, schema.org) comes from `src/lib/descriptions.ts`, keyed by slug, so re-running the photo import never touches it. A product without an entry shows the generic text `product.descriptionText`. When you rename a product's slug, rename its key there too.
- A category with no products yet (currently Rideaux, Meubles TV, Commodes) shows a "made to order" panel with a WhatsApp button instead of an empty grid.
- The home page "Nouveautés" and "Nos coups de cœur" selections are lists of slugs in `src/lib/catalog.ts`.
- The turnkey service page (Conception 3D, Aménagement, Ameublement & décoration d'intérieur) is written in `src/lib/services.ts`, with its "Fabricant de mobilier sur mesure à Marrakech" section and FAQ (`madeToMeasure`). The 3D design section shows a 10-second render (`src/assets/site/conception-3d-cuisine.mp4`, muted, no sound track): it loads and plays only once on screen, and stays on its poster with controls for visitors who ask for reduced motion.
- Every FAQ on the site (journal, services, professionals, category pages) is also published as schema.org `FAQPage`, so keep answers factual: no lead times, guarantees or client names the client hasn't confirmed.

### Adding photos

`scripts/import-client-photos.ts` converted the client's photo folder: it maps each photo to a product (the catalogue is defined at the top of the script), resizes to 1600 px WebP and turns the studio backdrop pure white so photos blend into the sand-coloured cards. The `CATALOGUE` list at the top of the script is the source of truth for names, photos and categories: to add or rename a product, put the photo in the client folder, edit the list and run it again. It **regenerates `products.json` and overwrites edits made there** (such as prices), so once prices arrive, either add a `price` field to the script or edit `products.json` by hand and stop re-running the import.

## Images and speed

All images are optimised at build time by Astro (`astro:assets`, using sharp), so you can drop full-size photos into `src/assets/`:

- **Large photos** (products, hero, banners, services, journal) use `src/components/Photo.astro`: **AVIF** for current browsers with a **WebP** fallback, in several widths, lazy-loaded below the fold, with fixed dimensions so nothing jumps while loading.
- **Thumbnails** (gallery, cart, colour chips) are 160px WebP.
- **Encoder quality** is set once in `astro.config.mjs` (`image.service.config`): AVIF 55, WebP 75, JPEG 72 (mozjpeg).
- **Share images** (WhatsApp, Facebook, X, LinkedIn previews) are 1200×630 JPEGs of 15–40 KB, generated at build time: see "SEO, sharing and AI assistants" below.
- **Caching**: content-hashed files in `/_astro/` are cached for a year (`dist/_astro/.htaccess`, written by `astro.config.mjs`); files that keep their name (share images, icons) for a week.
- **Logo SVGs** are minified with SVGO; re-run `bunx svgo --multipass public/brand/*.svg public/favicon.svg` if they change.

Astro caches generated images in `node_modules/.astro`. After changing the quality settings, delete that folder so every image is re-encoded.

## SEO, sharing and AI assistants

Everything below is generated by the build from the same data as the pages, so it stays in sync.

| What | Where it comes from |
| --- | --- |
| Title, description, canonical, hreflang (fr / en / ar / x-default), robots, Open Graph, X card | `src/layouts/Layout.astro` (each page passes its title, description and share image) |
| Share images, 1200×630: default `/og.jpg`, `/og/produit/<slug>.jpg`, `/og/categorie/<slug>.jpg` | `src/lib/og.ts` + `src/pages/og*.ts` (client photos on sand + vector logo; no typeset text, so they look the same on any build machine) |
| Structured data (JSON-LD): `FurnitureStore` with address, GPS, opening hours and profiles, `WebSite`, `BreadcrumbList`, `Product`, `CollectionPage` + `ItemList`, `Service`, `BlogPosting` | `Layout.astro` and each page component |
| `sitemap-index.xml` | `@astrojs/sitemap` (dev pages and 404 excluded) |
| `robots.txt` (all crawlers allowed, AI crawlers named explicitly) | `public/robots.txt` |
| `llms.txt` (summary) and `llms-full.txt` (every product in FR / EN / AR) for ChatGPT, Claude, Perplexity, Gemini… | `src/lib/llms.ts` |
| `site.webmanifest`, `icon-192.png`, `icon-512.png` (also the schema.org logo) | `src/pages/site.webmanifest.ts`, `src/pages/icon-*.png.ts` |
| Google Map of the showroom (contact page, home page) | `src/components/GoogleMap.astro`, lazy-loaded |

Business details used by all of this (address, postal code, GPS, hours, Google profile, social profiles) live in `src/lib/site.ts` and must stay identical to the Google Business Profile. Product pages have no `offers` in their schema while prices are "on request" (Google requires a price), so they are not eligible for price rich results until prices are added.

After a deploy: submit `https://dolcevitadesign.ma/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools, and check a product URL in the [Rich Results Test](https://search.google.com/test/rich-results). Facebook and WhatsApp cache previews: use the [Sharing Debugger](https://developers.facebook.com/tools/debug/) to refresh one.

## Prices

Prices are in **Moroccan dirhams**, shown as "5 880 DH" in French, "5,880 MAD" in English and "5.880 درهم" in Arabic (`src/lib/money.ts`). The client hasn't sent prices yet, so every product is `null` ("Prix sur demande"). Set real numbers in `products.json`; the price sort options appear in the shop as soon as one product has a price.

## Orders

There's no payment backend. The cart is stored in the visitor's browser, and **"Finaliser sur WhatsApp"** opens WhatsApp with the full order (items, quantities, total) addressed to the number in `src/lib/site.ts`. Each product page also has a direct "Commander sur WhatsApp" button.

`scripts/make-icons.ts` regenerates `public/og.jpg` (social share image) and `public/apple-touch-icon.png`.

## Journal

18 articles written for searches in Morocco and Marrakech (custom sofas, riads, villas, holiday rentals, travertine, 3D design, turnkey projects, climate, colours, mirrors, bouclé, care…), dated May–November 2026, each in French, English and Arabic with its own title, search description, FAQ (published as schema.org `FAQPage`) and a WhatsApp / showroom call to action.

- Articles live in `src/lib/articles/part-1.ts` … `part-3.ts`; the format is documented in `src/lib/articles/types.ts`. To add one, add an object with a new French slug, a date and a cover photo in `src/assets/blog/`.
- Inside text, link with `[label](category:canapes)`, `[label](product:slug)`, `[label](blog:slug)` or `[label](services|contact|shop|about|pro)`: each language gets its own URL, and a link to something that doesn't exist stops the build.
- A `products` block shows real product cards; keep product slugs in sync if a product is renamed.
- The old theme articles were replaced; their addresses (WordPress root and `/blog/…` in all three languages) redirect to the new articles in `public/.htaccess`.
