/* ==========================================================================
   Dahua cameras and recorders supplied and installed by Nazrova.
   Specifications are taken from Dahua's published product pages and
   datasheets (see `source` on each product), checked in December 2026.
   Dahua sells regional variants, so confirm the exact model before quoting.
   ========================================================================== */
import type { Product } from './products'
import brandImages from './brand-images.json'

const img = (slug: string) => (brandImages as Record<string, string>)[slug] ?? ''

export const dahuaProducts: Product[] = [
  {
    slug: 'dahua-ipc-hfw2441s-s',
    brand: 'Dahua',
    model: 'DH-IPC-HFW2441S-S',
    series: 'WizSense 2 series',
    name: 'Dahua IPC-HFW2441S-S 4MP WizSense IR Bullet',
    category: 'bullet',
    imageRemote: img('dahua-ipc-hfw2441s-s'),
    fallback: '/images/fallback/bullet.svg',
    summary: 'A dependable 4MP bullet with WizSense AI, a built-in microphone and 30 m infrared.',
    description: [
      'A 4MP bullet for gates, walls and car parks. WizSense deep learning sorts people and vehicles for intrusion and tripwire alerts, so wind, rain and animals cause fewer false alarms. Infrared reaches 30 metres, and 120 dB WDR helps against bright backgrounds.'
    ],
    keySpecs: ['4MP, 2.8 or 3.6 mm lens', 'IR 30 m, 120 dB WDR', 'WizSense AI, built-in mic'],
    specs: [
      { label: 'Image sensor', value: '1/2.9" CMOS' },
      { label: 'Resolution', value: '4MP, 2688 × 1520 at 20 fps (2560 × 1440 at 25/30 fps)' },
      { label: 'Lens', value: '2.8 mm (95°) or 3.6 mm (78°) fixed, F1.6' },
      { label: 'Detection range (DORI)', value: '2.8 mm: detect 63.6 m, identify 6.4 m; 3.6 mm: detect 85.4 m, identify 8.5 m' },
      { label: 'Night vision', value: 'IR LED up to 30 m' },
      { label: 'Low light', value: 'Colour 0.006 lux at F1.6' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Smart detection', value: 'Intrusion and tripwire with person and vehicle classification' },
      { label: 'Compression', value: 'Smart H.265+, H.265, Smart H.264+, H.264' },
      { label: 'Audio', value: 'Built-in microphone' },
      { label: 'Storage', value: 'microSD up to 256 GB' },
      { label: 'Power', value: '12 VDC or PoE 802.3af, max 5.1 W' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−40 °C to 60 °C' }
    ],
    features: ['WizSense person and vehicle classification', 'Built-in microphone', '120 dB WDR', 'Wide operating temperature'],
    bestFor: ['Homes', 'Shops', 'Car parks'],
    placement: 'Outdoor',
    source: 'https://www.dahuasecurity.com/products/network-products/network-cameras/wizsense-2-series/4mp/ipc-hfw2441s-s'
  },
  {
    slug: 'dahua-ipc-hdw2441t-s',
    brand: 'Dahua',
    model: 'DH-IPC-HDW2441T-S',
    series: 'WizSense 2 series',
    name: 'Dahua IPC-HDW2441T-S 4MP WizSense IR Eyeball',
    category: 'dome',
    imageRemote: img('dahua-ipc-hdw2441t-s'),
    fallback: '/images/fallback/turret.svg',
    summary: 'A 4MP eyeball turret with WizSense AI, a built-in microphone and 30 m infrared.',
    description: [
      'A tidy eyeball turret for entrances, porches, shop floors and offices. WizSense AI drives intrusion and tripwire alerts for people and vehicles, and SMD Plus filters out motion from leaves, rain and changing light. A built-in microphone records sound with the video.'
    ],
    keySpecs: ['4MP, 2.8 or 3.6 mm lens', 'IR 30 m, 120 dB WDR', 'WizSense AI, built-in mic'],
    specs: [
      { label: 'Image sensor', value: '1/2.9" CMOS' },
      { label: 'Resolution', value: '4MP, 2688 × 1520 at 20 fps (2560 × 1440 at 25/30 fps)' },
      { label: 'Lens', value: '2.8 mm (95°) or 3.6 mm (78°) fixed' },
      { label: 'Night vision', value: 'IR LED up to 30 m' },
      { label: 'Low light', value: 'Colour 0.006 lux' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Smart detection', value: 'Intrusion and tripwire with person and vehicle classification; SMD Plus' },
      { label: 'Compression', value: 'Smart H.265+, H.265, Smart H.264+, H.264' },
      { label: 'Audio', value: 'Built-in microphone' },
      { label: 'Storage', value: 'microSD up to 256 GB' },
      { label: 'Power', value: '12 VDC or PoE 802.3af, max 5.1 W' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−40 °C to 60 °C' }
    ],
    features: ['WizSense person and vehicle classification', 'SMD Plus filters false motion', 'Built-in microphone', 'Indoor and outdoor use'],
    bestFor: ['Homes', 'Offices', 'Shops'],
    placement: 'Indoor and outdoor',
    source: 'https://materialfile.dahuasecurity.com/uploads/cpq/prm-os-srv-res/smart/datasheetzipfiles/IPC-HDW2441T-S_S0_datasheet_20250218.pdf'
  },
  {
    slug: 'dahua-ipc-hfw2849s-s-il',
    brand: 'Dahua',
    model: 'DH-IPC-HFW2849S-S-IL (S2)',
    series: 'WizSense 2 series',
    name: 'Dahua IPC-HFW2849S-S-IL 8MP Smart Dual Light Bullet',
    category: 'bullet',
    imageRemote: img('dahua-ipc-hfw2849s-s-il'),
    fallback: '/images/fallback/bullet.svg',
    summary: 'A 4K (8MP) bullet with infrared and warm light, so it can record in colour at night.',
    description: [
      'An 8MP (4K) bullet with Smart Dual Light: infrared for a discreet picture, and a warm light that switches on for colour when people or vehicles are detected. WizSense AI drives intrusion and tripwire alerts, and Smart H.265+ coding keeps storage use down.'
    ],
    keySpecs: ['8MP 4K, 2.8 or 3.6 mm lens', 'IR 30 m plus warm light', 'WizSense AI, built-in mic'],
    specs: [
      { label: 'Image sensor', value: '1/2.7" CMOS' },
      { label: 'Resolution', value: '8MP, 3840 × 2160 at 20 fps (2688 × 1520 at 25/30 fps)' },
      { label: 'Lens', value: '2.8 mm (108°) or 3.6 mm (87°) fixed, F1.6' },
      { label: 'Night vision', value: 'IR up to 30 m; warm light up to 20 m (2.8 mm) or 30 m (3.6 mm)' },
      { label: 'Low light', value: 'Colour 0.008 lux at F1.6' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Smart detection', value: 'Intrusion and tripwire with person and vehicle classification; SMD Plus' },
      { label: 'Compression', value: 'Smart H.265+, H.265, Smart H.264+, H.264' },
      { label: 'Audio', value: 'Built-in microphone' },
      { label: 'Storage', value: 'microSD up to 512 GB' },
      { label: 'Power', value: '12 VDC (max 4.3 W) or PoE 802.3af (max 5.6 W)' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−40 °C to 60 °C' }
    ],
    features: ['4K detail', 'Smart Dual Light for colour at night', 'WizSense person and vehicle classification', 'Built-in microphone'],
    bestFor: ['Homes', 'Shops', 'Warehouses'],
    placement: 'Outdoor',
    source: 'https://www.dahuatech.com/bd/products/network-products/network-cameras/WizSense-2-Series/Smart-Dual-Light/IPC-HFW2849S-S-IL=S2',
    featured: true
  },
  {
    slug: 'dahua-sd49425xb-hnr',
    brand: 'Dahua',
    model: 'DH-SD49425XB-HNR-S3',
    series: 'WizSense PTZ',
    name: 'Dahua SD49425XB-HNR 4MP 25× Starlight IR PTZ',
    category: 'ptz',
    imageRemote: img('dahua-sd49425xb-hnr'),
    fallback: '/images/fallback/ptz.svg',
    summary: 'A 4MP PTZ with 25× optical zoom, Starlight low-light imaging and 100 m infrared.',
    description: [
      'A pan, tilt and zoom camera for large outdoor areas such as car parks, factory yards and perimeters. Starlight imaging keeps colour in very low light, infrared reaches 100 metres, and the 25× zoom brings distant activity close.',
      'Perimeter protection, face detection and SMD Plus run on the camera, so alerts focus on people and vehicles.'
    ],
    keySpecs: ['4MP, 25× optical zoom', 'Starlight, IR up to 100 m', 'Perimeter protection, IP66'],
    specs: [
      { label: 'Image sensor', value: '1/2.8" CMOS' },
      { label: 'Resolution', value: '4MP, 2560 × 1440 at 25/30 fps' },
      { label: 'Zoom', value: '25× optical' },
      { label: 'Lens', value: '4.8 to 120 mm, F1.6 to F3.8, horizontal field of view 56.2° to 2.6°' },
      { label: 'Night vision', value: '4 IR LEDs, up to 100 m' },
      { label: 'Low light', value: 'Colour 0.005 lux, B/W 0.0005 lux at F1.6' },
      { label: 'Smart detection', value: 'Perimeter protection, face detection, SMD Plus' },
      { label: 'Compression', value: 'Smart H.265+' },
      { label: 'Protection', value: 'IP66' }
    ],
    features: ['25× optical zoom', 'Starlight low-light imaging', '100 m infrared', 'Perimeter protection and face detection'],
    bestFor: ['Car parks', 'Factories', 'Large yards'],
    placement: 'Outdoor',
    source: 'https://www.dahuasecurity.com/de/products/All-Products/PTZ-Cameras/WizSense-Series/SD4/4MP/SD49425XB-HNR-S3'
  },
  {
    slug: 'dahua-nvr2108hs-8p-i2',
    brand: 'Dahua',
    model: 'DHI-NVR2108HS-8P-I2',
    series: 'WizSense NVR',
    name: 'Dahua NVR2108HS-8P-I2 8-Channel PoE WizSense NVR',
    category: 'recorder',
    imageRemote: img('dahua-nvr2108hs-8p-i2'),
    fallback: '/images/fallback/nvr.svg',
    summary: 'A compact 8-channel recorder with eight PoE ports, face recognition and SMD Plus.',
    description: [
      'A compact recorder for up to eight IP cameras of up to 12MP, powered through its eight PoE ports. One hard drive of up to 10 TB stores the footage, and HDMI shows up to 4K.',
      'The recorder runs its own AI: face detection and recognition and perimeter protection on one channel, and SMD Plus on four channels. It also works with ONVIF cameras from other makers.'
    ],
    keySpecs: ['8 channels, 8 PoE ports', '1 hard drive up to 10 TB', 'Face recognition, SMD Plus'],
    specs: [
      { label: 'Channels', value: '8 IP cameras, up to 12MP' },
      { label: 'Bandwidth', value: '144 Mbps incoming, 144 Mbps recording, 72 Mbps outgoing' },
      { label: 'Decoding', value: '6 × 1080p at 30 fps' },
      { label: 'Video outputs', value: 'HDMI (up to 4K) and VGA' },
      { label: 'Storage', value: '1 SATA bay, up to 10 TB' },
      { label: 'PoE', value: '8 ports, 10/100 Mbps' },
      { label: 'AI on the recorder', value: 'Face detection and recognition on 1 channel; perimeter protection on 1 channel; SMD Plus on 4 channels' },
      { label: 'Compression', value: 'Smart H.265+, H.265, Smart H.264+, H.264' }
    ],
    features: ['Eight PoE ports', 'Face recognition on the recorder', 'SMD Plus on four channels', 'Works with ONVIF cameras'],
    bestFor: ['Homes', 'Shops', 'Offices'],
    placement: 'Recorder',
    source: 'https://www.dahuasecurity.com/products/network-products/network-recorders/wizsense-series/nvr2-i2-series/nvr2108hs-8p-i2'
  }
]
