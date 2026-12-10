/* ==========================================================================
   Hikvision cameras and recorders supplied and installed by Nazrova.
   Specifications are taken from Hikvision's published datasheets and
   product pages (see `source` on each product), checked in December 2026.
   Hikvision sells regional variants, so confirm the exact model before quoting.
   ========================================================================== */
import type { Product } from './products'
import brandImages from './brand-images.json'

const img = (slug: string) => (brandImages as Record<string, string>)[slug] ?? ''

export const hikvisionProducts: Product[] = [
  {
    slug: 'hikvision-ds-2cd1043g2-liu',
    brand: 'Hikvision',
    model: 'DS-2CD1043G2-LIU',
    series: 'Value series',
    name: 'Hikvision DS-2CD1043G2-LIU 4MP Smart Hybrid Light Bullet',
    category: 'bullet',
    imageRemote: img('hikvision-ds-2cd1043g2-liu'),
    fallback: '/images/fallback/bullet.svg',
    summary: 'An affordable 4MP bullet that switches from infrared to white light when it spots a person or vehicle.',
    description: [
      'A value-series 4MP bullet for gates, driveways and shop fronts. Smart Hybrid Light keeps the camera discreet on infrared and turns on white light for a colour picture when a person or vehicle is detected. Both lights reach up to 30 metres.'
    ],
    keySpecs: ['4MP 2560 × 1440, 2.8 or 4 mm', 'IR and white light up to 30 m', 'Person and vehicle detection'],
    specs: [
      { label: 'Image sensor', value: '1/3" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2560 × 1440 at 20 fps' },
      { label: 'Lens', value: '2.8 mm or 4 mm fixed, F1.6' },
      { label: 'Detection range (DORI)', value: '2.8 mm: detect 63 m, identify 6 m; 4 mm: detect 78 m, identify 7 m' },
      { label: 'Night vision', value: 'Smart Hybrid Light: IR (850 nm) and white light, up to 30 m' },
      { label: 'Low light', value: 'Colour 0.005 lux at F1.6' },
      { label: 'Smart detection', value: 'Person and vehicle detection' }
    ],
    features: [
      'Infrared by default, white light when someone is detected',
      'Person and vehicle detection cuts false alarms',
      'Good value for multi-camera homes and shops'
    ],
    bestFor: ['Homes', 'Shops', 'Driveways'],
    placement: 'Outdoor',
    source: 'https://www.hikvision.com/tr/products/IP-Products/Network-Cameras/Value-Series/ds-2cd1043g2-liu-f-'
  },
  {
    slug: 'hikvision-ds-2cd1343g2-liu',
    brand: 'Hikvision',
    model: 'DS-2CD1343G2-LIU',
    series: 'Value series',
    name: 'Hikvision DS-2CD1343G2-LIU 4MP Smart Hybrid Light Turret',
    category: 'dome',
    imageRemote: img('hikvision-ds-2cd1343g2-liu'),
    fallback: '/images/fallback/turret.svg',
    summary: 'A 4MP turret with Smart Hybrid Light, a built-in microphone and person and vehicle detection.',
    description: [
      'A compact turret for porches, entrances and shop floors. It stays on infrared for a discreet picture and switches to white light for colour when a person or vehicle is detected, with both lights reaching up to 30 metres. A built-in microphone records sound with the video.'
    ],
    keySpecs: ['4MP, 2.8 or 4 mm lens', 'IR and white light up to 30 m', 'Built-in microphone, IP67'],
    specs: [
      { label: 'Image sensor', value: '1/3" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2560 × 1440 at 20 fps' },
      { label: 'Lens', value: '2.8 mm (98°) or 4 mm (78°) fixed, F1.6' },
      { label: 'Detection range (DORI)', value: '2.8 mm: detect 63 m, identify 6 m; 4 mm: detect 78 m, identify 7 m' },
      { label: 'Night vision', value: 'IR and white light up to 30 m, smart supplement light' },
      { label: 'Low light', value: 'Colour 0.005 lux at F1.6' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Compression', value: 'H.265+, H.265, H.264+, H.264' },
      { label: 'Audio', value: 'Built-in microphone with noise filtering' },
      { label: 'Power', value: '12 VDC (max 5 W) or PoE 802.3af (max 6.5 W)' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−30 °C to 60 °C' }
    ],
    features: ['Smart Hybrid Light', 'Person and vehicle detection', 'Built-in microphone', 'IP67 weatherproof housing'],
    bestFor: ['Homes', 'Shops', 'Offices'],
    placement: 'Indoor and outdoor',
    source: 'https://assets.hikvision.com/prd/public/all/doc/m000155601/Datasheet-for-DS-2CD1343G2-LIUF-US.pdf'
  },
  {
    slug: 'hikvision-ds-2cd2047g2h-liu-sl',
    brand: 'Hikvision',
    model: 'DS-2CD2047G2H-LIU/SL',
    series: 'ColorVu, Pro series',
    name: 'Hikvision DS-2CD2047G2H-LIU/SL 4MP ColorVu Smart Hybrid Light Bullet',
    category: 'bullet',
    imageRemote: img('hikvision-ds-2cd2047g2h-liu-sl'),
    fallback: '/images/fallback/bullet.svg',
    summary: 'A 4MP ColorVu mini bullet with an F1.0 lens, strobe light and audible warning, and two-way audio.',
    description: [
      'Hikvision ColorVu cameras pair a very bright F1.0 lens with a large 1/1.8" sensor to keep the picture in colour at night. This mini bullet adds Smart Hybrid Light, so it can stay on infrared until a person or vehicle appears and then switch to white light.',
      'When someone crosses a set line or enters a zone, it can flash a strobe light and sound a warning through its built-in speaker, and you can talk back through the app.'
    ],
    keySpecs: ['4MP, F1.0 ColorVu lens', 'Strobe light and audible warning', 'Two-way audio, 130 dB WDR'],
    specs: [
      { label: 'Image sensor', value: '1/1.8" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2688 × 1520 at 25/30 fps' },
      { label: 'Lens', value: '2.8 mm (111.9°), 4 mm (95.2°) or 6 mm (58.4°), F1.0' },
      { label: 'Detection range (DORI)', value: '4 mm: detect 77 m, identify 7.7 m; 6 mm: detect 115.6 m, identify 11.6 m' },
      { label: 'Night vision', value: 'IR and white light up to 40 m' },
      { label: 'Low light', value: 'Colour 0.0005 lux at F1.0' },
      { label: 'Wide dynamic range', value: '130 dB' },
      { label: 'Smart detection', value: 'Person and vehicle classification; line crossing, intrusion, region entrance and exit' },
      { label: 'Audio', value: 'Built-in microphone and speaker (95 dB at 10 cm)' },
      { label: 'Storage', value: 'microSD up to 512 GB' },
      { label: 'Power', value: '12 VDC (max 6.5 W) or PoE 802.3af (max 8 W)' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−30 °C to 60 °C' }
    ],
    features: ['Colour at night with an F1.0 lens', 'Strobe light and spoken warning', 'Two-way audio', 'Person and vehicle classification'],
    bestFor: ['Homes', 'Shops', 'Car parks'],
    placement: 'Outdoor',
    source: 'https://assets.hikvision.com/prd/normal/all/doc/sm000058456/DS-2CD2047G2H-LIU_SL_Datasheet_20260105.pdf',
    featured: true
  },
  {
    slug: 'hikvision-ds-2cd2143g2-is',
    brand: 'Hikvision',
    model: 'DS-2CD2143G2-IS',
    series: 'AcuSense, Pro series',
    name: 'Hikvision DS-2CD2143G2-IS 4MP AcuSense Vandal Dome',
    category: 'dome',
    imageRemote: img('hikvision-ds-2cd2143g2-is'),
    fallback: '/images/fallback/dome.svg',
    summary: 'A tough 4MP dome rated IP67 and IK10, with AcuSense person and vehicle detection.',
    description: [
      'A vandal-resistant dome for corridors, entrances and stairwells, or anywhere a camera might be knocked or tampered with. AcuSense deep learning picks out people and vehicles from other movement, so the alerts you get are worth checking. 120 dB WDR keeps faces readable against bright doorways.'
    ],
    keySpecs: ['4MP, 2.8 or 4 mm lens', 'IR 30 m, 120 dB WDR', 'IP67 and IK10 vandal-resistant'],
    specs: [
      { label: 'Image sensor', value: '1/3" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2688 × 1520 at 25/30 fps' },
      { label: 'Lens', value: '2.8 mm (103°) or 4 mm (84°) fixed, F1.6' },
      { label: 'Detection range (DORI)', value: '2.8 mm: detect 67 m, identify 6 m; 4 mm: detect 80 m, identify 8 m' },
      { label: 'Night vision', value: 'IR (850 nm) up to 30 m' },
      { label: 'Low light', value: 'Colour 0.005 lux at F1.6' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Smart detection', value: 'Line crossing, intrusion, face detection and motion detection with person and vehicle classification' },
      { label: 'Audio and alarm', value: 'Audio in and out; 1 alarm input and output' },
      { label: 'Storage', value: 'microSD up to 512 GB' },
      { label: 'Power', value: '12 VDC (max 5 W) or PoE 802.3af (max 6.5 W)' },
      { label: 'Protection', value: 'IP67, IK10' },
      { label: 'Operating temperature', value: '−30 °C to 60 °C' }
    ],
    features: ['Vandal-resistant IK10 housing', 'AcuSense person and vehicle classification', '120 dB WDR for bright entrances', 'Audio and alarm connections'],
    bestFor: ['Offices', 'Schools', 'Corridors'],
    placement: 'Indoor and outdoor',
    source: 'https://assets.hikvision.com/prd/normal/all/doc/sm000058939/DS-2CD2143G2-IS_Datasheet_20251021.pdf'
  },
  {
    slug: 'hikvision-ds-2de4425iw-de-t5',
    brand: 'Hikvision',
    model: 'DS-2DE4425IW-DE(T5)',
    series: 'DarkFighter PTZ',
    name: 'Hikvision DS-2DE4425IW-DE(T5) 4MP 25× IR PTZ',
    category: 'ptz',
    imageRemote: img('hikvision-ds-2de4425iw-de-t5'),
    fallback: '/images/fallback/ptz.svg',
    summary: 'A 4MP speed dome with 25× optical zoom and infrared up to 100 metres.',
    description: [
      'A pan, tilt and zoom camera for car parks, yards, factory grounds and building perimeters. The 25× optical zoom (4.8 to 120 mm) brings distant number plates and faces closer, and infrared lights the scene up to 100 metres at night.',
      'Deep-learning detection classifies people and vehicles for line-crossing and intrusion alerts, and the camera can capture faces. It runs from PoE+ or 12 VDC.'
    ],
    keySpecs: ['4MP, 25× optical zoom', 'IR up to 100 m', 'Person and vehicle detection'],
    specs: [
      { label: 'Image sensor', value: '1/2.8" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2560 × 1440 at 25/30 fps' },
      { label: 'Zoom', value: '25× optical, 16× digital' },
      { label: 'Lens', value: '4.8 to 120 mm, horizontal field of view 55° to 2.4°' },
      { label: 'Night vision', value: 'IR up to 100 m' },
      { label: 'Low light', value: 'Colour 0.005 lux, B/W 0.001 lux' },
      { label: 'Wide dynamic range', value: '120 dB' },
      { label: 'Pan and tilt', value: 'Pan 360°, tilt −15° to 90°, up to 80°/s; 300 presets' },
      { label: 'Smart detection', value: 'Line crossing, intrusion, region entrance and exit with person and vehicle classification; face capture' },
      { label: 'Storage', value: 'microSD up to 256 GB' },
      { label: 'Power', value: '12 VDC or PoE+ (802.3at), max 18 W' },
      { label: 'Protection', value: 'IP66, 6000 V surge protection' },
      { label: 'Operating temperature', value: '−30 °C to 65 °C' }
    ],
    features: ['25× optical zoom', '100 m infrared', 'Person and vehicle classification', 'Face capture'],
    bestFor: ['Car parks', 'Factories', 'Large yards'],
    placement: 'Outdoor',
    source: 'https://assets.hikvision.com/prd/public/all/doc/m000048590/Datasheet-of-DS-2DE4425IW-DET5_V5.7.0_20220704.pdf'
  },
  {
    slug: 'hikvision-ds-2cd1043g2-liduf-4g-sl',
    brand: 'Hikvision',
    model: 'DS-2CD1043G2-LIDUF/4G/SL',
    series: '4G series',
    name: 'Hikvision DS-2CD1043G2-LIDUF/4G/SL 4MP 4G Smart Hybrid Light Bullet',
    category: 'solar',
    imageRemote: img('hikvision-ds-2cd1043g2-liduf-4g-sl'),
    fallback: '/images/fallback/bullet.svg',
    summary: 'A 4MP bullet with its own 4G connection, for sites with power but no internet line.',
    description: [
      'For building sites, farms, kiosks and remote gates where there is power but no wired internet. A nano SIM gives the camera its own 4G connection, and it records to a microSD card of up to 512 GB.',
      'Smart Hybrid Light switches from infrared to white light when a person or vehicle appears, and the camera can flash its light and talk through its built-in speaker.'
    ],
    keySpecs: ['4MP with 4G LTE (nano SIM)', 'IR and white light up to 30 m', 'Two-way audio, microSD up to 512 GB'],
    specs: [
      { label: 'Image sensor', value: '1/2.7" progressive scan CMOS' },
      { label: 'Resolution', value: '4MP, 2560 × 1440 at 20 fps' },
      { label: 'Lens', value: '2.8 mm (94°) or 4 mm (70°) fixed' },
      { label: 'Mobile network', value: '4G LTE Cat 1, nano SIM (bands vary by regional version)' },
      { label: 'Night vision', value: 'IR (850 nm) and white light up to 30 m' },
      { label: 'Low light', value: 'Colour 0.01 lux at F2.2' },
      { label: 'Smart detection', value: 'Person and vehicle motion detection' },
      { label: 'Audio', value: 'Built-in microphone and speaker, two-way audio' },
      { label: 'Storage', value: 'microSD up to 512 GB' },
      { label: 'Power', value: '12 VDC, max 9 W' },
      { label: 'Protection', value: 'IP67' },
      { label: 'Operating temperature', value: '−30 °C to 40 °C' }
    ],
    features: ['Built-in 4G modem', 'Smart Hybrid Light', 'Two-way audio', 'Records to a memory card'],
    bestFor: ['Building sites', 'Farms', 'Remote gates'],
    placement: 'Outdoor',
    source: 'https://assets.hikvision.com/prd/normal/all/doc/sm000066491/DS-2CD1043G2-LIDUF_4G_SL-_LA_Datasheet_20260409.pdf'
  },
  {
    slug: 'hikvision-ds-7604nxi-k1-4p',
    brand: 'Hikvision',
    model: 'DS-7604NXI-K1/4P(E)',
    series: 'AcuSense K series NVR',
    name: 'Hikvision DS-7604NXI-K1/4P 4-Channel PoE AcuSense NVR',
    category: 'recorder',
    imageRemote: img('hikvision-ds-7604nxi-k1-4p'),
    fallback: '/images/fallback/nvr.svg',
    summary: 'A 4-channel recorder with four PoE ports and AcuSense AI, for homes and small shops.',
    description: [
      'A compact recorder for up to four IP cameras, each powered over its network cable through the four PoE ports. It takes one hard drive of up to 16 TB and shows a 4K picture on a TV over HDMI.',
      'AcuSense filters motion alerts down to people and vehicles, and AcuSearch makes it quicker to find the moment you need in recordings.'
    ],
    keySpecs: ['4 channels, 4 PoE ports', '1 hard drive up to 16 TB', '4K HDMI output, AcuSense AI'],
    specs: [
      { label: 'Channels', value: '4 IP cameras' },
      { label: 'Bandwidth', value: '40 Mbps incoming, 80 Mbps outgoing' },
      { label: 'Decoding', value: 'Up to 4 × 8MP or 3 × 12MP at 30 fps (AI off)' },
      { label: 'Video outputs', value: 'HDMI up to 4K and VGA, independent' },
      { label: 'Storage', value: '1 SATA bay, up to 16 TB' },
      { label: 'PoE', value: '4 ports, IEEE 802.3af/at, up to 50 W' },
      { label: 'Network', value: '1 gigabit Ethernet port' },
      { label: 'AI on the recorder', value: 'Perimeter protection and face detection on 2 channels up to 4MP; Motion Detection 2.0 on all channels' },
      { label: 'Power', value: '48 VDC, up to 10 W without hard drive' },
      { label: 'Operating temperature', value: '−10 °C to 55 °C' }
    ],
    features: ['Four PoE ports', 'AcuSense person and vehicle filtering', '4K HDMI output', 'AcuSearch for faster playback'],
    bestFor: ['Homes', 'Small shops', 'Offices'],
    placement: 'Recorder',
    source: 'https://assets.hikvision.com/prd/normal/all/doc/m000170618/DS-7604NXI-K1_4PE_Datasheet_20260929.pdf'
  },
  {
    slug: 'hikvision-ds-7608nxi-k2-8p',
    brand: 'Hikvision',
    model: 'DS-7608NXI-K2/8P(E)',
    series: 'AcuSense K series NVR',
    name: 'Hikvision DS-7608NXI-K2/8P 8-Channel PoE AcuSense NVR',
    category: 'recorder',
    imageRemote: img('hikvision-ds-7608nxi-k2-8p'),
    fallback: '/images/fallback/nvr.svg',
    summary: 'An 8-channel recorder with eight PoE ports and two hard-drive bays.',
    description: [
      'Records up to eight IP cameras and powers them through eight PoE ports. Two hard-drive bays of up to 16 TB each give long recording times, and the HDMI output shows up to 4K.',
      'AcuSense on the recorder filters motion down to people and vehicles, and face picture comparison works on all eight channels.'
    ],
    keySpecs: ['8 channels, 8 PoE ports', '2 hard drives up to 16 TB each', '4K HDMI output, AcuSense AI'],
    specs: [
      { label: 'Channels', value: '8 IP cameras' },
      { label: 'Bandwidth', value: '80 Mbps incoming, 160 Mbps outgoing' },
      { label: 'Decoding', value: 'Up to 5 × 8MP or 8 × 4MP at 30 fps (AI off)' },
      { label: 'Video outputs', value: 'HDMI up to 4K and VGA, independent' },
      { label: 'Storage', value: '2 SATA bays, up to 16 TB each' },
      { label: 'PoE', value: '8 ports, IEEE 802.3af/at, up to 80 W in total' },
      { label: 'Network', value: '1 gigabit Ethernet port' },
      { label: 'AI on the recorder', value: 'Perimeter protection and face detection on 2 channels up to 4MP; face picture comparison on 8 channels; Motion Detection 2.0 on all channels' },
      { label: 'Power', value: '48 VDC, up to 15 W without hard drives' },
      { label: 'Operating temperature', value: '−10 °C to 55 °C' }
    ],
    features: ['Eight PoE ports', 'Two hard-drive bays', 'AcuSense AI on the recorder', '4K HDMI output'],
    bestFor: ['Shops', 'Offices', 'Warehouses'],
    placement: 'Recorder',
    source: 'https://assets.hikvision.com/prd/normal/all/doc/m000170623/DS-7608NXI-K2_8PE_Datasheet_20261012.pdf'
  }
]
