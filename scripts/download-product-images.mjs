/**
 * Downloads the product photos listed in app/data/tiandy-images.json and
 * app/data/brand-images.json (Hikvision, Dahua) into public/images/products/,
 * so the site serves them from your own domain.
 *
 * Run once (and again after adding products):  npm run images
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const readJson = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8').catch(() => '{}'))
const sources = {
  ...(await readJson('app/data/tiandy-images.json')),
  ...(await readJson('app/data/brand-images.json'))
}
const outDir = new URL('public/images/products/', root)
await mkdir(outDir, { recursive: true })

// Photos you added yourself are kept: any product already listed in product-images.json
// whose file exists is skipped.
const mapFile = new URL('app/data/product-images.json', root)
const existing = JSON.parse(await readFile(mapFile, 'utf8').catch(() => '{}'))
const map = {}
let ok = 0

for (const [slug, url] of Object.entries(sources)) {
  if (existing[slug]) {
    const file = new URL('public' + existing[slug], root)
    const present = await access(file).then(() => true, () => false)
    if (present) {
      map[slug] = existing[slug]
      ok++
      console.log(`  kept   ${existing[slug]} (your own photo)`)
      continue
    }
  }
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Nazrova image sync)' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const type = res.headers.get('content-type') || ''
    const ext = type.includes('jpeg') ? 'jpg' : type.includes('webp') ? 'webp' : 'png'
    const buffer = Buffer.from(await res.arrayBuffer())
    await writeFile(new URL(`${slug}.${ext}`, outDir), buffer)
    map[slug] = `/images/products/${slug}.${ext}`
    ok++
    console.log(`  saved  ${slug}.${ext}  (${Math.round(buffer.length / 1024)} KB)`)
  } catch (err) {
    console.warn(`  failed ${slug}: ${err.message} (the site will keep using the online image)`)
  }
}

await writeFile(mapFile, JSON.stringify(map, null, 2) + '\n')
console.log(`\n${ok} of ${Object.keys(sources).length} product images saved to public/images/products/`)
