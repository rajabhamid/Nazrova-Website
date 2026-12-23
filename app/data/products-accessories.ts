/* ==========================================================================
   Accessories: network and RG59 cable, RJ45 leads, hard drives and power supplies.
   Specifications are taken from each maker's published product pages and
   datasheets (see `source` on each product), checked in December 2026.
   Confirm the exact version and stock before quoting.
   ========================================================================== */
import type { Product } from './products'
import brandImages from './brand-images.json'

const img = (slug: string) => (brandImages as Record<string, string>)[slug] ?? ''

/** The surveillance drives in a range differ only in size, model and a few figures */
const skyhawk = (tb: number, model: string, bays: number): Product => ({
  slug: `seagate-skyhawk-${tb}tb-${model.toLowerCase()}`,
  brand: 'Seagate',
  model,
  series: 'SkyHawk',
  name: `Seagate ${model} SkyHawk ${tb}TB Hard Drive`,
  category: 'hard-drive',
  imageRemote: img(`seagate-skyhawk-${tb}tb-${model.toLowerCase()}`),
  fallback: '/images/fallback/hard-drive.svg',
  summary: `A ${tb}TB hard drive made for recorders that run day and night.`,
  description: [
    `A ${tb}TB SkyHawk drive for NVRs and DVRs. It is designed for always-on recording, supports up to 64 cameras and suits recorders with up to ${bays} drive bays. How many days it holds depends on the number of cameras, their resolution and the recording mode.`
  ],
  keySpecs: [`${tb}TB, 3.5-inch SATA`, 'Up to 64 cameras', '3-year limited warranty'],
  specs: [
    { label: 'Capacity', value: `${tb}TB` },
    { label: 'Form factor', value: '3.5-inch' },
    { label: 'Interface', value: 'SATA 6 Gb/s' },
    { label: 'Cache', value: '256 MB' },
    { label: 'Recording technology', value: 'CMR' },
    { label: 'Cameras supported', value: 'Up to 64' },
    { label: 'Drive bays supported', value: `Up to ${bays}` },
    { label: 'Workload rating', value: '180 TB a year' },
    { label: 'Warranty', value: '3-year limited' }
  ],
  features: ['Designed for always-on recording', 'SkyHawk Health Management', 'CMR recording'],
  bestFor: ['NVRs', 'DVRs'],
  placement: 'Inside the recorder',
  source:
    'https://www.seagate.com/content/dam/seagate/en_as/content-fragments/products/datasheets/skyhawk-ai-hm/skyhawk-3-5-hdd-DS1902-17-2107US-July-2021-en_AS.pdf'
})

const wdPurple = (tb: number, model: string, bays: number): Product => ({
  slug: `wd-purple-${tb}tb-${model.toLowerCase()}`,
  brand: 'WD',
  model,
  series: 'Purple',
  name: `WD ${model} Purple ${tb}TB Hard Drive`,
  category: 'hard-drive',
  imageRemote: img(`wd-purple-${tb}tb-${model.toLowerCase()}`),
  fallback: '/images/fallback/hard-drive.svg',
  summary: `A ${tb}TB surveillance hard drive for recorders that never switch off.`,
  description: [
    `A ${tb}TB WD Purple drive for NVRs and DVRs that record around the clock. AllFrame technology helps reduce frame loss, and the drive suits recorders with up to ${bays} drive bays. How many days it holds depends on the number of cameras, their resolution and the recording mode.`
  ],
  keySpecs: [`${tb}TB, 3.5-inch SATA`, 'Up to 64 HD cameras', '3-year limited warranty'],
  specs: [
    { label: 'Capacity', value: `${tb}TB` },
    { label: 'Form factor', value: '3.5-inch' },
    { label: 'Interface', value: 'SATA 6 Gb/s' },
    { label: 'Cache', value: '256 MB' },
    { label: 'Recording technology', value: 'CMR' },
    { label: 'Cameras supported', value: 'Up to 64 HD cameras' },
    { label: 'Drive bays supported', value: `Up to ${bays}` },
    { label: 'Warranty', value: '3-year limited' }
  ],
  features: ['Built for 24/7 surveillance recording', 'AllFrame technology', 'CMR recording'],
  bestFor: ['NVRs', 'DVRs'],
  placement: 'Inside the recorder',
  source: 'https://www.westerndigital.com/products/internal-drives/wd-purple-hdd'
})

export const accessoryProducts: Product[] = [
  {
    slug: 'dahua-pfm920i-6un-c-cat6-cable',
    brand: 'Dahua',
    model: 'PFM920I-6UN-C',
    series: 'Cat 6 cable',
    name: 'Dahua PFM920I-6UN-C Cat 6 Cable, 305 m',
    category: 'cat-6-wire',
    imageRemote: img('dahua-pfm920i-6un-c-cat6-cable'),
    fallback: '/images/fallback/cable.svg',
    summary: 'A 305 m box of copper Cat 6 cable that carries video and PoE power together.',
    description: [
      'Cat 6 UTP cable with oxygen-free copper conductors and a white PVC sheath, supplied as a 305 metre carton. One cable carries both network data and PoE power to each camera.'
    ],
    keySpecs: ['305 m carton', 'Oxygen-free copper, 24 AWG', 'Supports PoE'],
    specs: [
      { label: 'Category', value: 'Cat 6 UTP, 4 pairs' },
      { label: 'Length', value: '305 m (1,000 ft) ± 1.5 m' },
      { label: 'Conductor', value: 'Oxygen-free copper (99.97%), 0.53 mm, 24 AWG' },
      { label: 'Insulation', value: 'HDPE' },
      { label: 'Sheath', value: 'White PVC, 6.0 mm diameter' },
      { label: 'Fire class', value: 'CPR Eca' },
      { label: 'Warranty', value: '10 years from the maker' }
    ],
    features: ['Oxygen-free copper conductors', 'Data and PoE power on one cable', 'Separator between the pairs'],
    bestFor: ['IP cameras', 'Indoor cabling', 'Office networks'],
    placement: 'Indoor',
    source: 'https://www.dahuasecurity.com/au/products/All-Products/Accessories/Cabling/Cables/Network-Cable/PFM920I-6UN-C'
  },
  {
    slug: 'dahua-pfm920-6u-outdoor-cat6-cable',
    brand: 'Dahua',
    model: 'PFM920-6U',
    series: 'Cat 6 cable',
    name: 'Dahua PFM920-6U Outdoor Cat 6 Cable, 305 m',
    category: 'cat-6-wire',
    imageRemote: img('dahua-pfm920-6u-outdoor-cat6-cable'),
    fallback: '/images/fallback/cable.svg',
    summary: 'Outdoor Cat 6 cable with a black PE sheath that resists water.',
    description: [
      'Cat 6 cable for outdoor camera runs, supplied as a 305 metre carton. The black polyethylene sheath gives a degree of water resistance, and the oxygen-free copper conductors carry data and PoE power together.'
    ],
    keySpecs: ['305 m carton, outdoor', 'Oxygen-free copper, 0.57 mm', 'Black PE sheath'],
    specs: [
      { label: 'Category', value: 'Cat 6 U/UTP, 4 pairs' },
      { label: 'Length', value: '305 m (1,000 ft)' },
      { label: 'Conductor', value: 'Oxygen-free copper (99.97%), 0.57 mm' },
      { label: 'Sheath', value: 'Black MDPE, a degree of water resistance' },
      { label: 'Compliance', value: 'RoHS' },
      { label: 'Warranty', value: '10 years from the maker' }
    ],
    features: ['Sheath made for outdoor use', 'Oxygen-free copper conductors', 'Data and PoE power on one cable'],
    bestFor: ['Outdoor cameras', 'Gates and boundary walls', 'Farmhouses'],
    placement: 'Outdoor',
    source: 'https://www.dahuasecurity.com/bd/products/Accessories/Cabling/Cables/Network-Cable/PFM920-6U=V1'
  },
  {
    slug: 'hikvision-ds-1ln6u-g-cat6-cable',
    brand: 'Hikvision',
    model: 'DS-1LN6U-G',
    series: 'Cat 6 cable',
    name: 'Hikvision DS-1LN6U-G Cat 6 Cable, 305 m',
    category: 'cat-6-wire',
    imageRemote: img('hikvision-ds-1ln6u-g-cat6-cable'),
    fallback: '/images/fallback/cable.svg',
    summary: 'A 305 m box of 23 AWG solid copper Cat 6 cable, Fluke tested.',
    description: [
      'Solid bare copper Cat 6 cable with a grey PVC sheath, supplied as a 305 metre carton. Its quality is verified by Fluke testing, and it is made for long PoE runs to IP cameras.'
    ],
    keySpecs: ['305 m carton', 'Solid copper, 23 AWG', 'Fluke tested'],
    specs: [
      { label: 'Category', value: 'Cat 6 U/UTP, 4 pairs' },
      { label: 'Length', value: '305 m ± 1.5 m' },
      { label: 'Conductor', value: 'Solid bare copper (99.95%), 0.55 mm, 23 AWG' },
      { label: 'Insulation', value: 'HDPE' },
      { label: 'Sheath', value: 'Grey PVC, 6.0 mm diameter' },
      { label: 'Standards', value: 'ISO/IEC 11801, ANSI/TIA-568-C.2, RoHS 2.0' },
      { label: 'Temperature', value: '−20 °C to 75 °C' }
    ],
    features: ['Solid copper conductors', 'Separator and rip cord', 'Verified by Fluke test'],
    bestFor: ['IP cameras', 'Indoor cabling', 'Office networks'],
    placement: 'Indoor',
    source: 'https://www.hikvision.com/korean/products/display-and-control/cables/network-cables/ds-1ln6u-g'
  },
  {
    slug: 'dahua-pfm972-6u-rj45-patch-cord',
    brand: 'Dahua',
    model: 'PFM972-6U-1/2/3',
    series: 'Patch cord',
    name: 'Dahua PFM972-6U RJ45 Patch Cord, 1 to 3 m',
    category: 'cat-6-wire',
    imageRemote: img('dahua-pfm972-6u-rj45-patch-cord'),
    fallback: '/images/fallback/patch-cord.svg',
    summary: 'A ready-made Cat 6 lead with RJ45 plugs on both ends, in 1, 2 or 3 m.',
    description: [
      'A ready-made Cat 6 lead for connecting recorders, switches, routers and cameras. It has RJ45 plugs on both ends and flexible stranded copper conductors.'
    ],
    keySpecs: ['1, 2 or 3 m', 'RJ45 plugs on both ends', 'Cat 6, 24 AWG copper'],
    specs: [
      { label: 'Category', value: 'Cat 6 UTP' },
      { label: 'Lengths', value: '1 m, 2 m or 3 m' },
      { label: 'Conductor', value: 'Oxygen-free copper, stranded, 24 AWG' },
      { label: 'Connectors', value: 'RJ45 male, both ends' },
      { label: 'Sheath', value: 'PVC; yellow, blue or grey' }
    ],
    features: ['Ready to plug in', 'Flexible stranded conductors', 'Gold-plated contacts'],
    bestFor: ['Recorders', 'Network switches', 'Routers'],
    placement: 'Indoor',
    source: 'https://www.dahuasecurity.com/products/All-Products/Accessories/Cabling/Cabling-Accessory/PFM972-6U-3'
  },
  {
    slug: 'hikvision-ds-1np6uec0-rj45-patch-cord',
    brand: 'Hikvision',
    model: 'DS-1NP6UEC0',
    series: 'Patch cord',
    name: 'Hikvision DS-1NP6UEC0 RJ45 Patch Cord, 0.5 to 10 m',
    category: 'cat-6-wire',
    imageRemote: img('hikvision-ds-1np6uec0-rj45-patch-cord'),
    fallback: '/images/fallback/patch-cord.svg',
    summary: 'A gigabit Cat 6 lead in six lengths, from 0.5 m up to 10 m.',
    description: [
      'A Cat 6 patch cord with bare copper conductors for links between recorders, switches, routers and cameras. It suits gigabit networks and comes in six lengths, so the rack stays tidy.'
    ],
    keySpecs: ['0.5, 1, 2, 3, 5 or 10 m', 'Suits gigabit networks', 'Bare copper, 24 AWG'],
    specs: [
      { label: 'Category', value: 'Cat 6 U/UTP' },
      { label: 'Lengths', value: '0.5, 1, 2, 3, 5 or 10 m' },
      { label: 'Conductor', value: 'Bare copper (99.95%), 7 × 0.2 mm, 24 AWG' },
      { label: 'Network speeds', value: '10, 100 and 1000 Mbps Ethernet' },
      { label: 'Operating voltage', value: '57 V' },
      { label: 'Sheath', value: 'PVC, 5.8 mm; orange or grey' },
      { label: 'Compliance', value: 'TIA-568.2-D, ISO/IEC 11801, RoHS 2.0' }
    ],
    features: ['Six lengths', 'Gold-plated plug contacts', 'Bare copper conductors'],
    bestFor: ['Recorders', 'Network switches', 'Routers'],
    placement: 'Indoor',
    source: 'https://www.hikvision.com/cz/products/premises-distribution-system/copper/patch-cord/ds-1np6uec0'
  },
  {
    slug: 'rg59-cctv-cable-roll-80-yards',
    model: 'RG59, 80 yards',
    series: 'CCTV cable roll',
    name: 'RG59 CCTV Cable Roll, 80 Yards',
    category: 'rg-wire',
    imageRemote: img('rg59-cctv-cable-roll-80-yards'),
    fallback: '/images/fallback/cable-roll.svg',
    summary: 'An 80-yard roll of pure copper RG59 cable with video and power wires in one PVC jacket.',
    description: [
      'An 80-yard RG59 roll with a 20-gauge pure copper core and 24 copper wires, for a strong video signal with little interference. The 10 + 10 power cables run in the same jacket, so each camera needs one cable and the installation stays tidy.',
      'It suits DVR camera systems in homes, offices and commercial buildings, with camera runs of up to 80 yards. The durable PVC coating protects the wires against wear, heat and weather.'
    ],
    keySpecs: ['80 yards, RG59', '20-gauge pure copper core', 'Video and power in one cable'],
    specs: [
      { label: 'Cable type', value: 'RG59 CCTV cable roll' },
      { label: 'Length', value: '80 yards' },
      { label: 'Core', value: '20-gauge thick, pure copper' },
      { label: 'Video cable', value: '24 copper wires' },
      { label: 'Power cables', value: '10 + 10' },
      { label: 'Outer coating', value: 'Premium PVC, weather resistant' },
      { label: 'Works with', value: 'DVR, NVR, analog cameras, AHD/TVI/CVI' },
      { label: 'Maximum run', value: '80 yards' }
    ],
    features: [
      '24 copper wires for a clear video signal',
      '10 + 10 power cables for a stable supply',
      'Durable PVC coating protects against wear, heat and weather',
      'Suits long camera runs of up to 80 yards'
    ],
    bestFor: ['Homes', 'Offices', 'Commercial installations'],
    placement: 'Indoor and outdoor',
    // Photo: WCCTV (wcctv.co.za), CB10-1 RG59 Power White 100m. Get their permission or use your own photo before going live.
    source: 'Supplier listing provided by Nazrova, December 2026'
  },
  skyhawk(2, 'ST2000VX017', 8),
  skyhawk(4, 'ST4000VX016', 16),
  skyhawk(6, 'ST6000VX009', 16),
  skyhawk(8, 'ST8000VX010', 16),
  wdPurple(2, 'WD22PURZ', 8),
  wdPurple(4, 'WD43PURZ', 16),
  wdPurple(6, 'WD64PURZ', 16),
  wdPurple(8, 'WD85PURZ', 16),
  {
    slug: 'power-supply-12v-5a',
    model: '12V 5A, 60 W',
    series: 'Power supply',
    name: 'CCTV Power Supply 12V 5A',
    category: 'power',
    imageRemote: img('power-supply-12v-5a'),
    fallback: '/images/fallback/power-adapter.svg',
    summary: 'A 60 W adapter that runs 4 to 8 CCTV cameras, or a DVR or NVR, on stable 12 V power.',
    description: [
      'A desktop switching (SMPS) adapter that delivers 60 W of regulated 12 V DC power. Filtered, stable voltage helps prevent night-vision flicker and random restarts.',
      'Cameras draw more current at night, when their infrared lights come on, and a small adapter shared by several cameras can be overloaded. A 5 A supply leaves more headroom. How many cameras it can run depends on what each one draws, so send us your models and we will check.'
    ],
    keySpecs: ['12 V DC, 5 A (60 W)', 'Runs 4 to 8 cameras', '5.5 × 2.1 mm DC plug'],
    specs: [
      { label: 'Input', value: 'AC 100–240 V, 50/60 Hz' },
      { label: 'Output', value: 'DC 12 V, 5 A (60 W)' },
      { label: 'DC plug', value: '5.5 × 2.1 mm, centre positive' },
      { label: 'Type', value: 'Desktop SMPS adapter with power lead' },
      { label: 'Cameras', value: '4 to 8, depending on the current each one draws' },
      { label: 'Works with', value: 'CCTV cameras, DVR, NVR, LED strips, routers' },
      { label: 'Condition', value: 'Imported lot stock, fully tested' }
    ],
    features: [
      'Stable, filtered voltage',
      'More headroom than a 2 A adapter',
      'Common 5.5 × 2.1 mm plug fits most CCTV cameras, DVRs and NVRs',
      'Tested before dispatch'
    ],
    bestFor: ['4 to 8 camera systems', 'DVRs and NVRs', 'LED strips and routers'],
    placement: 'Indoor',
    // Photo: Shenzhen City Jinrui Energy Technology (made-in-china.com). Get their permission or use your own photo before going live.
    source: 'Supplier listing provided by Nazrova, December 2026'
  },
  {
    slug: 'dahua-pfm320d-12v-2a-power-adapter',
    brand: 'Dahua',
    model: 'PFM320D series',
    series: 'Power adapter',
    name: 'Dahua PFM320D 12V 2A Power Adapter',
    category: 'power',
    imageRemote: img('dahua-pfm320d-12v-2a-power-adapter'),
    fallback: '/images/fallback/power-adapter.svg',
    summary: 'A 12 V, 2 A adapter with surge, temperature and overcurrent protection.',
    description: [
      'A plug-in adapter that powers a 12 V DC device drawing up to 2 A. It protects against surges, overheating and overcurrent, and an indicator light shows when it is working. Plug types vary, so tell us which one you need.'
    ],
    keySpecs: ['12 V DC, 2 A output', '100–240 V input', 'Surge and overcurrent protection'],
    specs: [
      { label: 'Input', value: '100–240 V, 50/60 Hz, 0.6 A' },
      { label: 'Output', value: '12 V DC, 2 A' },
      { label: 'DC plug', value: '5.5 × 2.1 mm' },
      { label: 'Input plug', value: 'European, British or North American version' },
      { label: 'Leads', value: 'AC 50 cm, DC 80 cm' },
      { label: 'Operating temperature', value: '−30 °C to 70 °C' },
      { label: 'Size and weight', value: '104 × 45 × 33 mm, 170 g' }
    ],
    features: ['Indicator light', 'Surge and over-temperature protection', 'Wide input voltage'],
    bestFor: ['Single 12 V cameras', 'Replacement adapters'],
    placement: 'Indoor',
    source: 'https://www.dahuasecurity.com/au/products/accessories/power-adapters-&-supplies/dc-power-adapter/pfm320d-series'
  },
  {
    slug: 'dahua-pfm341-9ch-power-supply-box',
    brand: 'Dahua',
    model: 'PFM341-9CH',
    series: 'Power supply box',
    name: 'Dahua PFM341-9CH 12V 5A Power Supply Box, 9 Outputs',
    category: 'power',
    imageRemote: img('dahua-pfm341-9ch-power-supply-box'),
    fallback: '/images/fallback/power-box.svg',
    summary: 'One lockable metal box that powers up to nine 12 V cameras, 5 A in total.',
    description: [
      'A wall-mounted power box with nine fused 12 V outputs, so one mains connection replaces a row of separate adapters. The 5 A total is shared between the outputs, so add up what your cameras draw before choosing it.'
    ],
    keySpecs: ['9 outputs, 12 V DC', '5 A in total', 'Fuse and LED for each output'],
    specs: [
      { label: 'Input', value: 'AC 90–264 V' },
      { label: 'Outputs', value: '9 × 12 V DC' },
      { label: 'Maximum output', value: '5 A in total' },
      { label: 'Output protection', value: '9 replaceable fuses, up to 2.5 A per output' },
      { label: 'Efficiency', value: '84%' },
      { label: 'Installation', value: 'Wall mount, lockable metal case' },
      { label: 'Size and weight', value: '165 × 165 × 50 mm, 0.9 kg' }
    ],
    features: ['A fuse for each output', 'LED for each output', 'Lockable metal case'],
    bestFor: ['Small 12 V camera systems', 'Homes', 'Shops'],
    placement: 'Indoor',
    source: 'https://www.dahuasecurity.com/products/accessories/power-adapters-&-supplies/distributed-power/pfm341-9ch'
  },
  {
    slug: 'dahua-pfm342-9ch-power-supply-box',
    brand: 'Dahua',
    model: 'PFM342-9CH',
    series: 'Power supply box',
    name: 'Dahua PFM342-9CH 12V 10A Power Supply Box, 9 Outputs',
    category: 'power',
    imageRemote: img('dahua-pfm342-9ch-power-supply-box'),
    fallback: '/images/fallback/power-box.svg',
    summary: 'A 120 W power box with nine fused outputs for cameras that draw more current.',
    description: [
      'A wall-mounted power box with nine fused 12 V outputs and 10 A in total, twice the capacity of the PFM341-9CH. Use it where cameras have strong night lighting or motors and draw more power. The 10 A total is shared between the outputs.'
    ],
    keySpecs: ['9 outputs, 12 V DC', '10 A (120 W) in total', 'Fuse and LED for each output'],
    specs: [
      { label: 'Input', value: 'AC 90–264 V' },
      { label: 'Outputs', value: '9 × 12 V DC' },
      { label: 'Maximum output', value: '10 A, 120 W in total' },
      { label: 'Output protection', value: '9 replaceable fuses, up to 3 A per output' },
      { label: 'Efficiency', value: '87%' },
      { label: 'Operating temperature', value: '−20 °C to 45 °C' },
      { label: 'Installation', value: 'Wall mount' },
      { label: 'Size and weight', value: '315 × 215 × 53 mm, 2.47 kg' }
    ],
    features: ['A fuse for each output', 'LED for each output', 'Overload and over-voltage protection'],
    bestFor: ['Larger 12 V camera systems', 'Shops', 'Warehouses'],
    placement: 'Indoor',
    source: 'https://www.dahuasecurity.com/products/accessories/power-adapters-&-supplies/distributed-power/pfm342-9ch'
  }
]
