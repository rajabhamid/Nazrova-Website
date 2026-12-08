# Nazrova — CCTV and security website (Nuxt 4)

Website for Nazrova, a security services & solutions group. *We see what others miss.*
Every "buy" action is replaced by a WhatsApp Business chat with the product or enquiry pre-filled.

## Brand (Nazrova brand book v1.0, December 2026)

| Element | Where it lives |
| --- | --- |
| Colours: Night `#1A1D21`, Signal Orange `#F5862A`, White, Ink `#121417`, Graphite `#4A5058`, Slate `#5A7590`, Mist `#DCE5EC`, Fog `#F2F4F6` | `app/assets/css/main.css` (tokens at the top) |
| Fonts: Inter Tight (headlines, logo, labels) and Inter (body), self-hosted | `nuxt.config.ts`, `app/assets/css/main.css` |
| Logo: lockup, wordmark with orange dot, Focus N symbol (vector paths) | `app/components/ui/NazrovaLogo.vue`, `public/favicon.svg` |
| Name, descriptor, tagline, services line | `app/app.config.ts` |

Signal Orange is the recording light: use it only for the logo dot, bullets and small highlights,
never for large areas or body text. Uppercase is for taglines and short labels only.

## Pages

| Route | What it contains |
| --- | --- |
| `/` | Interactive camera-feed hero, research findings, "Security for every space" property selector, value of a camera system, featured cameras, how we work, FAQs, call to action |
| `/products` | 55 Tiandy cameras and recorders with category filters and search (filters are kept in the URL, e.g. `/products?category=solar`) |
| `/products/[slug]` | Product detail page with specifications, features, box contents and related products |
| `/about` | About Nazrova, promises, why Tiandy, industry trends, process and team roles |
| `/contact` | Enquiry form that opens WhatsApp with the message written, plus phone, email, address and hours |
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

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Before going live: edit one file

Open **`app/app.config.ts`** and replace the placeholder details. Every button and link on the site reads from here.

```ts
whatsappNumber: '15550001234',   // international format, digits only, no + or spaces
phoneDisplay: '+1 555 000 1234',
phoneHref: '+15550001234',
email: 'hello@nazrova.com',
address: '...',
hours: [...],
mapEmbedUrl: '',                 // optional Google Maps embed URL; the map stays hidden until set
social: { ... }                  // remove any you don't use
```

Also update `url` (your domain) and review `app/pages/privacy-policy.vue`. The policy is a solid starting template, but have it checked against the data protection law where you operate.

## Product catalogue (Tiandy)

The catalogue lists nine real Tiandy models across six categories. Specifications come from Tiandy's published product
pages and datasheets; each product links to its source page from its detail page. Tiandy revises models, so check the
current datasheet before quoting.

| To change… | Edit |
| --- | --- |
| Products, specs, categories | `app/data/products.ts` |
| Product photo links | `app/data/tiandy-images.json` |
| Property setups, research findings, process steps, FAQs | `app/data/content.ts` |
| Colours, fonts, spacing | `app/assets/css/main.css` (tokens at the top) |
| Hero camera feed scenes | `app/lib/feed.ts` |

### Product photos

Each product shows Tiandy's official photo, loaded from Tiandy's image server. To serve the photos from your own
hosting instead (recommended for production), run this once before building:

```bash
npm run images
```

It saves the photos to `public/images/products/` and the site uses those copies automatically. If a photo ever fails to
load, a neutral illustration of that camera type (in `public/images/fallback/`) is shown instead.

Make sure your dealer agreement allows you to use Tiandy's product photos and brand name.

### Adding another Tiandy product

1. Copy an entry in `app/data/products.ts` and give it a unique `slug`.
2. Add the photo URL for that slug to `app/data/tiandy-images.json` (right-click the image on Tiandy's product page and
   copy the image address).
3. Pick a `fallback` illustration from `public/images/fallback/` and set `featured: true` to show it on the home page.
4. Run `npm run images` again.

## Deploying

**Static hosting (recommended)** — Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any cPanel host:

```bash
npm run generate
```

Upload the contents of `.output/public/`. All 44 pages are pre-rendered, so no server is needed.

**Node server:**

```bash
npm run build
node .output/server/index.mjs
```

## Technical notes

- Nuxt 4, Vue 3, TypeScript. No UI framework, so the bundle stays small.
- One typeface, Inter, is self-hosted via `@fontsource-variable/inter` and exposed as the CSS variable `--font-inter-next` in `app/assets/css/main.css`; no requests go to Google.
- The hero feed is drawn on a `<canvas>`. It pauses when off-screen or when the tab is hidden, has a pause button, and starts paused for visitors who prefer reduced motion.
- All controls are real buttons with keyboard support; the property selector follows the ARIA tabs pattern.
- SEO: per-page titles and descriptions, Open Graph tags, and `LocalBusiness` / `Product` structured data.

## Research sources used in the copy

- Video surveillance market size and growth: Grand View Research and Fortune Business Insights (2026 reports)
- Burglar deterrence: University of North Carolina at Charlotte study of 422 convicted burglars
- CCTV in car parks: Welsh and Farrington, Campbell Collaboration systematic review
- 2026 trends (edge AI, hybrid cloud, solar and 4G cameras): Pelco, LS Vision and Grand View Research

Links are in `app/data/content.ts`. Market figures change every year, so review them annually.
