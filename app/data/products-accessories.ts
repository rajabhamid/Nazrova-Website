/* ==========================================================================
   Accessories: network and RG59 cable, RJ45 leads, hard drives and power supplies.
   Specifications are taken from each maker's published product pages and
   datasheets (see `source` on each product), checked in December 2026.
   Confirm the exact version and stock before quoting.
   ========================================================================== */
import type { Product } from './products'
import brandImages from './brand-images.json'

const img = (slug: string) => (brandImages as Record<string, string>)[slug] ?? ''

/** Imported drives: the four sizes share everything but the text about capacity */
const hardDrive = (size: string, summary: string, description: string, extra: { features: string[]; bestFor: string[]; footage: string }): Product => {
  const slug = `hard-drive-${size.toLowerCase()}`
  return {
    slug,
    model: '3.5-inch SATA',
    series: 'Hard drive',
    name: `Imported Hard Drive, ${size}`,
    category: 'hard-drive',
    imageRemote: img(slug),
    fallback: '/images/fallback/hard-drive.svg',
    summary,
    description: [
      description,
      'This is an imported, refurbished drive, not a new sealed one, and Nazrova covers it with a 6-month warranty. The brand depends on the stock we have, so the drive you receive may look different from the photo.'
    ],
    keySpecs: [`${size}, 3.5-inch SATA`, 'For DVRs, NVRs and desktop PCs', '6-month warranty'],
    specs: [
      { label: 'Capacity', value: size },
      { label: 'Form factor', value: '3.5-inch internal' },
      { label: 'Interface', value: 'SATA' },
      { label: 'Works with', value: 'DVRs, NVRs and desktop PCs' },
      { label: 'Recording time', value: extra.footage },
      { label: 'Condition', value: 'Imported, refurbished' },
      { label: 'Warranty', value: '6 months from Nazrova' }
    ],
    features: [...extra.features, 'Standard SATA connection', '6-month warranty from Nazrova'],
    bestFor: extra.bestFor,
    placement: 'Inside the recorder or PC',
    // Photos are examples found online. Get permission or use your own photos before going live.
    source: 'Details provided by Nazrova, December 2026. Recording time: 4 cameras, all day, 4 Mbps each (172.8 GB a day).'
  }
}

export const accessoryProducts: Product[] = [
  {
    slug: 'cat-6-wire-roll',
    model: 'Cat 6 UTP',
    series: 'Cat 6 cable roll',
    name: 'Cat 6 Wire Roll',
    category: 'cat-6-wire',
    imageRemote: img('cat-6-wire-roll'),
    fallback: '/images/fallback/cable-roll.svg',
    summary: 'A roll of white Cat 6 network wire for IP cameras, recorders and office networks.',
    description: [
      'A simple roll of white Cat 6 wire with four twisted pairs and a separator that keeps the pairs apart. Use it to connect IP cameras, recorders, switches and routers.',
      'Tell us how many metres you need and where the wire will run, and we will confirm the length, price and availability on WhatsApp.'
    ],
    keySpecs: ['Cat 6 UTP', '4 twisted pairs', 'White jacket'],
    specs: [
      { label: 'Category', value: 'Cat 6 UTP' },
      { label: 'Wires', value: '4 twisted pairs (8 wires)' },
      { label: 'Separator', value: 'Yes, between the pairs' },
      { label: 'Colour', value: 'White' },
      { label: 'Length', value: 'Ask us on WhatsApp' }
    ],
    features: ['Four twisted pairs', 'Separator between the pairs', 'Clean white jacket'],
    bestFor: ['IP cameras', 'Office networks', 'Homes'],
    placement: 'Indoor',
    // Photo supplied by Nazrova. If it came from another seller's listing, get their permission or use your own photo.
    source: 'Photo provided by Nazrova, December 2026. Specifications are what the photo shows; confirm length and conductor.'
  },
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
  hardDrive(
    '500GB',
    'A low-cost 500GB drive for a small camera system or a basic PC.',
    'The smallest and most affordable size, for one to four cameras where a few days of recordings are enough. It suits a small home or shop, or a recorder set to save video only when something moves.',
    { features: ['Lowest-cost size', 'Good for motion-only recording'], bestFor: ['Small homes', 'Small shops', 'Basic PCs'], footage: 'About 3 days with 4 cameras (estimate)' }
  ),
  hardDrive(
    '1TB',
    'A 1TB drive that suits most four-camera systems at home or in a shop.',
    'A practical size for a typical four-camera system. It holds about twice as much as a 500GB drive, so you have more time to go back and check an incident before old footage is replaced.',
    { features: ['Popular size for four cameras', 'Twice the space of 500GB'], bestFor: ['Homes', 'Shops', 'Desktop PCs'], footage: 'About 6 days with 4 cameras (estimate)' }
  ),
  hardDrive(
    '2TB',
    'A 2TB drive for longer recordings, or for systems with four to eight cameras.',
    'More room for offices, larger homes and shops that run four to eight cameras or record at higher resolution. With four cameras it can keep well over a week of footage.',
    { features: ['Room for more cameras or higher resolution', 'Over a week of footage with four cameras'], bestFor: ['Offices', 'Larger homes', 'Busy shops'], footage: 'About 12 days with 4 cameras (estimate)' }
  ),
  hardDrive(
    '4TB',
    'A 4TB drive for eight or more cameras, or for keeping footage for weeks.',
    'The largest size here, for warehouses, offices and shops with eight or more cameras, or where footage must be kept for longer. Some older recorders cannot use a drive this large, so send us your DVR or NVR model and we will check.',
    { features: ['Largest size we list', 'Suits eight or more cameras'], bestFor: ['Warehouses', 'Offices', 'Larger camera systems'], footage: 'About 23 days with 4 cameras (estimate)' }
  ),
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
    slug: 'power-adapter-12v-1a',
    model: '12V 1A, refurbished',
    series: 'Power adapter',
    name: 'CCTV Power Adapter 12V 1A, Refurbished',
    category: 'power',
    imageRemote: img('power-adapter-12v-1a'),
    fallback: '/images/fallback/power-adapter.svg',
    summary: 'A refurbished 12 V, 1 A plug-in adapter for a CCTV or Wi-Fi camera, DVR or NVR.',
    description: [
      'A compact plug-in adapter with a steady 12 V, 1 A output for devices that need up to 1 A. It is refurbished and tested, which makes it a low-cost replacement for a worn-out adapter or a spare to keep ready.',
      'Its small size fits tight spaces. Check the current printed on your camera or recorder before you order: if it needs more than 1 A, choose a larger size.'
    ],
    keySpecs: ['12 V DC, 1 A output', 'Refurbished, fully tested', 'Compact plug-in design'],
    specs: [
      { label: 'Output', value: 'DC 12 V, 1 A' },
      { label: 'Condition', value: 'Refurbished, fully tested and working' },
      { label: 'Type', value: 'Plug-in adapter with DC lead' },
      { label: 'Works with', value: 'Most CCTV cameras, Wi-Fi cameras, DVRs, NVRs and networking equipment that need up to 1 A' },
      { label: 'Other sizes', value: '2 A, 5 A, 8 A, 10 A, 14 A and 18 A' }
    ],
    features: [
      'Stable 12 V output protects connected devices',
      'Works with most security cameras and networking equipment',
      'Refurbished and quality checked',
      'Compact, easy to fit in tight spaces',
      'Low-cost replacement or backup'
    ],
    bestFor: ['Single cameras', 'Replacement adapters', 'Backups'],
    placement: 'Indoor',
    // Photo supplied by Nazrova; its label reads 12V 2A. Replace it with a photo of the 1A unit before going live.
    source: 'Supplier listing provided by Nazrova, December 2026'
  },
  {
    slug: 'camera-stand-2-feet',
    model: '2 feet, wall mount',
    series: 'Camera stand',
    name: 'CCTV Camera Wall Mount Stand, 2 Feet',
    category: 'mounts',
    imageRemote: img('camera-stand-2-feet'),
    fallback: '/images/fallback/camera-stand.svg',
    summary: 'A heavy-duty 2-feet metal pole with a plastic base that raises a camera for a wider view.',
    description: [
      'A 2-feet metal pole on a firm plastic base, for places where a camera fixed flat to the wall would not see enough. The extra reach widens the view and gives you more choice of position.',
      'The base has ready-made screw holes, so it is quick to fix. The rust-resistant finish stands up to rain, sun and humidity, for corridors, garage entrances, boundary walls and parking areas.'
    ],
    keySpecs: ['2-feet metal pole', 'Plastic base with screw holes', 'Rust-resistant, indoor or outdoor'],
    specs: [
      { label: 'Length', value: '2 feet' },
      { label: 'Pole', value: 'Heavy-duty metal' },
      { label: 'Base', value: 'Plastic, with screw holes' },
      { label: 'Finish', value: 'Rust and weather resistant' },
      { label: 'Fits', value: 'Most standard bullet and dome cameras' },
      { label: 'Use', value: 'Indoor and outdoor' }
    ],
    features: [
      'Raises the camera for better coverage',
      'Ready-made screw holes for easy fixing',
      'Withstands rain, sun and humidity',
      'Small base keeps the installation neat'
    ],
    bestFor: ['Homes', 'Shops', 'Parking areas', 'Warehouses'],
    placement: 'Indoor and outdoor',
    // Photo: MultyByte (multybyte.com), a similar telescopic stand. Get their permission or use your own photo before going live.
    source: 'Supplier listing provided by Nazrova, December 2026'
  }
]
