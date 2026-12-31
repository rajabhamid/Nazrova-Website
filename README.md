# Nazrova — CCTV and security website (Nuxt 4)

Website for Nazrova, a security services & solutions group. *We see what others miss.*
Every "buy" action is replaced by a WhatsApp Business chat with the product or enquiry pre-filled.

## Brand (Nazrova brand book v1.0, December 2026)

| Element | Where it lives |
| --- | --- |
| Colours: Night `#1A1D21`, Signal Orange `#F5862A`, White, Ink `#121417`, Graphite `#4A5058`, Slate `#5A7590`, Mist `#DCE5EC`, Fog `#F2F4F6` | `app/assets/css/main.css` (tokens at the top) |
| Font: Plus Jakarta Sans for headlines and body text, self-hosted | `nuxt.config.ts`, `app/assets/css/main.css` |
| Logo: lockup, wordmark with orange dot, Focus N symbol (vector paths) | `app/components/ui/NazrovaLogo.vue`, `public/favicon.svg` |
| Name, descriptor, tagline, services line | `app/app.config.ts` |

Signal Orange is the recording light: use it only for the logo dot, bullets and small highlights,
never for large areas or body text. Uppercase is for taglines and short labels only.

## Pages

| Route | What it contains |
| --- | --- |
| `/` | Interactive camera-feed hero, "What your cameras do in 24 hours" day-and-night timeline, "Security for every space" property selector, value of a camera system, how we work, featured cameras, FAQs, call to action |
| `/products` | Hikvision, Dahua and Tiandy cameras and recorders, with a search bar and a side menu of brands and product types (filters are kept in the URL, e.g. `/products?brand=dahua&category=ptz`) |
| `/products/[slug]` | Product detail page with specifications, features, box contents and related products |
| `/about` | About Nazrova, promises, the brands we install, industry trends, process and team roles |
| `/contact` | Enquiry form that opens WhatsApp with the message written, plus phone, email and hours |
| `/privacy-policy` | Privacy policy written for a CCTV installer |

## Put it on GitHub

This folder is already a Git repository with a first commit on the `main` branch.

1. Create an **empty** repository on GitHub (no README, no .gitignore, no licence).
2. In this folder, run:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

To put your own name on the first commit before pushing:

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
git commit --amend --reset-author --no-edit
```

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Before going live: edit one file

Open **`app/app.config.ts`** and replace the placeholder details. Every button and link on the site reads from here.

```ts
whatsappNumber: '923254877917',  // international format, digits only, no + or spaces
phoneDisplay: '+92 325 4877917',
phoneHref: '+923254877917',
email: 'info@nazrova.com',
hours: [...],                    // footer: false keeps a line off the footer
social: { ... }                  // remove any you don't use
```

Also update `url` (your domain) and review `app/pages/privacy-policy.vue`. The policy is a solid starting template, but have it checked against the data protection law where you operate.

## Product catalogue (Hikvision, Dahua and Tiandy)

The catalogue lists real models from three brands: 8 Hikvision, 5 Dahua and 67 Tiandy cameras and recorders, across six
product types. Specifications come from each maker's published product pages and datasheets; each product keeps its
`source` link in the data file for your reference, and the site itself does not show it. Makers revise models and sell
regional variants, so check the current datasheet before quoting.

The products page has a search bar and a side menu of brands. Choosing a brand opens its product types. Filters are
kept in the address, so you can link straight to them, e.g. `/products?brand=hikvision&category=bullet`.

| To change… | Edit |
| --- | --- |
| Brands and their descriptions, categories, Tiandy products | `app/data/products.ts` |
| Hikvision products | `app/data/products-hikvision.ts` |
| Dahua products | `app/data/products-dahua.ts` |
| Accessories: cable, RJ45 leads, hard drives, power | `app/data/products-accessories.ts` |
| Product photo links | `app/data/tiandy-images.json` (Tiandy), `app/data/brand-images.json` (Hikvision, Dahua) |
| Day-and-night timeline, property setups, process steps, FAQs | `app/data/content.ts` |
| Colours, fonts, spacing | `app/assets/css/main.css` (tokens at the top) |
| Hero camera feed scenes | `app/lib/feed.ts` |

### Product photos

Products show the maker's official photo, or a distributor's photo where the maker has none online. Every time the
site is published, the GitHub Pages workflow runs:

```bash
npm run images
```

It downloads each photo (or takes your own photo from `app/data/product-images.json`), trims the empty space around
the product and centres it at the same size on a square white canvas, so every product card looks the same. The tidied
copies go to `public/images/products/auto/` and the site serves them from your own domain. Your own photos are never
changed. You can run the command locally too, to preview the result before publishing.

On the product cards the photos blend into the grey panel, so a white photo background never shows as a white box.
If a photo cannot be downloaded, the site uses the online image instead; products without a photo, or whose photo
fails to load, show a neutral illustration of that camera type (in `public/images/fallback/`).
Most Hikvision and Dahua products have no photo address yet: add one to `app/data/brand-images.json` to show it.

Make sure your dealer agreements allow you to use each brand's product photos and name.

### Adding a product

1. Copy an entry in the brand's product file and give it a unique `slug`.
2. Add the photo URL for that slug to `app/data/brand-images.json` (or `tiandy-images.json` for Tiandy). Right-click the
   image on the maker's product page and copy the image address.
3. Pick a `fallback` illustration from `public/images/fallback/` and set `featured: true` to show it on the home page.
4. Run `npm run images` again.

### Accessory sections

Cat 6 Wire, RG Wire, Hard Drive, Power Adapters & Supplies, and Camera Mounts & Stands sit under the brands in the side menu. Edit their names,
descriptions and WhatsApp messages in `accessories` in `app/data/products.ts`. Link straight to one with, for example,
`/products?category=hard-drive`. A section with no products shows a WhatsApp enquiry button; give a product that section's
id as its `category` and it shows product cards instead.

### Adding a brand

Add it to `brands` in `app/data/products.ts`, add its name to `BrandName`, create a `products-<brand>.ts` file like the
others, and add its list to `products` at the bottom of `products.ts`. It then appears in the side menu automatically.

## Deploying

**Static hosting (recommended)** — Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any cPanel host:

```bash
npm run generate
```

Upload the contents of `.output/public/`. All 101 pages are pre-rendered, so no server is needed.

**Node server:**

```bash
npm run build
node .output/server/index.mjs
```

## Technical notes

- Nuxt 4, Vue 3, TypeScript. No UI framework, so the bundle stays small.
- One typeface, Plus Jakarta Sans, is self-hosted via `@fontsource-variable/plus-jakarta-sans` and exposed as `--font-display` and `--font-body` in `app/assets/css/main.css`; no requests go to Google.
- Motion: the home hero plays one load sequence (corners close in, the tagline pulls into focus, the recording light comes on). Elsewhere, add `v-reveal` (or `v-reveal="120"` for a delay in ms) to bring an element into focus as it scrolls into view (`app/plugins/reveal.ts`), and the `lockon` class to show orange lock-on corners on hover, focus or `.is-locked`. Everything is static for visitors who prefer reduced motion, and content stays visible without JavaScript.
- The hero feed is drawn on a `<canvas>`. It pauses when off-screen or when the tab is hidden, has a pause button, and starts paused for visitors who prefer reduced motion.
- All controls are real buttons with keyboard support; the property selector follows the ARIA tabs pattern.
- SEO: per-page titles and descriptions, Open Graph tags, and `LocalBusiness` / `Product` structured data.

## Sources

The site shows no outside source links. Each product keeps a `source` field in its data file recording where its
specifications came from, for your reference only; check it against the maker's current datasheet before quoting.
