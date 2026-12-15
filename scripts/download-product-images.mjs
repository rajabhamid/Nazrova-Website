/**
 * Prepares every product photo so the site serves tidy, consistent copies from its own domain.
 *
 * For each product it takes your own photo (listed in app/data/product-images.json) or, if there is
 * none, downloads the photo listed in app/data/tiandy-images.json or app/data/brand-images.json.
 * It then trims the empty space around the product, scales it to the same size as every other
 * photo and centres it on a square white canvas. The results go to public/images/products/auto/
 * and are listed in app/data/product-images-auto.json, which the site uses first.
 *
 * Your own photos are never changed or removed: tidied copies are written next to them.
 * A photo that cannot be downloaded is skipped, and the site keeps using the online image.
 *
 * Run it after adding products:  npm run images
 * The GitHub Pages deploy also runs it on every publish.
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import sharp from 'sharp'

/** Size of every finished photo, in pixels (square) */
const SIZE = 1000
/** Share of the canvas the product may fill, in width or height, leaving an even margin */
const FILL = 0.86
/** How close to white a border pixel must be to count as empty background (0 to 255) */
const TRIM_THRESHOLD = 24
/** Photos downloaded at the same time */
const PARALLEL = 6

const root = new URL('../', import.meta.url)
const readJson = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8').catch(() => '{}'))
const exists = (url) => access(url).then(() => true, () => false)

const online = {
  ...(await readJson('app/data/tiandy-images.json')),
  ...(await readJson('app/data/brand-images.json'))
}
const own = await readJson('app/data/product-images.json')
const slugs = [...new Set([...Object.keys(own), ...Object.keys(online)])].filter((s) => own[s] || online[s])

const outDir = new URL('public/images/products/auto/', root)
await mkdir(outDir, { recursive: true })
const mapFile = new URL('app/data/product-images-auto.json', root)

/** Trims the background around the product and centres it on a square white canvas */
async function tidy(input) {
  // Flatten transparency onto white first, so every photo is trimmed and blended the same way
  // and lift off-white backgrounds (#f4f4f4 and lighter) to pure white so they blend away on the site
  const flat = await sharp(input, { failOn: 'none' })
    .rotate()
    .flatten({ background: '#ffffff' })
    .linear(1.05, 0)
    .png()
    .toBuffer()
  let trimmed = flat
  try {
    trimmed = await sharp(flat).trim({ background: '#ffffff', threshold: TRIM_THRESHOLD }).png().toBuffer()
  } catch {
    // an all-white or unusual image cannot be trimmed; use it as it is
  }
  const box = Math.round(SIZE * FILL)
  const product = await sharp(trimmed).resize(box, box, { fit: 'inside', kernel: 'lanczos3' }).png().toBuffer()
  return sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: '#ffffff' } })
    .composite([{ input: product, gravity: 'centre' }])
    .webp({ quality: 86 })
    .toBuffer()
}

async function load(slug) {
  if (own[slug]) {
    const file = new URL('public' + own[slug], root)
    if (await exists(file)) return { input: await readFile(file), from: `your photo ${own[slug]}` }
  }
  const url = online[slug]
  if (!url) throw new Error('no photo listed')
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Nazrova image sync)', Accept: 'image/*' },
    signal: AbortSignal.timeout(30000)
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return { input: Buffer.from(await res.arrayBuffer()), from: new URL(url).hostname }
}

const map = {}
let failed = 0
async function prepare(slug) {
  try {
    const { input, from } = await load(slug)
    await writeFile(new URL(`${slug}.webp`, outDir), await tidy(input))
    map[slug] = `/images/products/auto/${slug}.webp`
    console.log(`  ready  ${slug}  (from ${from})`)
  } catch (err) {
    failed++
    console.warn(`  skipped ${slug}: ${err.message} (the site keeps using the online image)`)
  }
}

const queue = [...slugs]
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (queue.length) await prepare(queue.shift())
  })
)

// Keep the list in a stable order so it only changes when photos do
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]))
await writeFile(mapFile, JSON.stringify(sorted, null, 2) + '\n')
console.log(`\n${Object.keys(map).length} of ${slugs.length} product photos ready in public/images/products/auto/` + (failed ? ` (${failed} skipped)` : ''))
