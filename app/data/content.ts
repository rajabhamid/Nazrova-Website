/* ---------------------------------------------------------------------------
   Research findings shown on the home and about pages.
   Sources were checked in October 2026. Update figures as new studies appear.
--------------------------------------------------------------------------- */
export const research = [
  {
    statement: 'About 6 in 10 burglars said they would pick another target if they saw cameras.',
    detail:
      'Researchers at UNC Charlotte interviewed 422 convicted burglars about how they choose a property. Visible cameras and alarms were among the strongest deterrents they named.',
    source: 'University of North Carolina at Charlotte, burglar decision-making study',
    url: 'https://www.security.org/security-cameras/deter-crime/'
  },
  {
    statement: 'Car parks with CCTV saw crime fall by about half.',
    detail:
      'A systematic review of CCTV evaluations found the largest effect in car parks, with a reduction of around 51%. Results were strongest where cameras were combined with better lighting and active monitoring.',
    source: 'Welsh and Farrington, Campbell Collaboration systematic review',
    url: 'https://www.clearway.co.uk/news/do-security-cameras-deter-crime/'
  },
  {
    statement: 'The video surveillance market is growing by roughly 10 to 13% a year.',
    detail:
      'Analysts value the global market at between USD 70 and 95 billion in 2026, with forecasts of more than USD 200 billion in the early 2030s. Homes and small businesses are a fast-growing share.',
    source: 'Grand View Research and Fortune Business Insights, 2026 market reports',
    url: 'https://www.grandviewresearch.com/industry-analysis/video-surveillance-market-report'
  },
  {
    statement: 'AI detection is now standard, even on mid-range cameras.',
    detail:
      'Processing on the camera itself means it can tell a person or vehicle from a swaying branch, so phone alerts are fewer and more useful. Industry reports for 2026 describe this as the default, not a premium extra.',
    source: 'Pelco and LS Vision, 2026 video security trend reports',
    url: 'https://www.pelco.com/blog/cctv-and-video-security-camera-trends'
  }
]

/* ---------------------------------------------------------------------------
   Industry trends shaping the products we recommend (About page)
--------------------------------------------------------------------------- */
export const trends = [
  {
    title: 'Intelligence moves into the camera',
    text: 'Edge AI processes video on the device, which means faster alerts, less bandwidth and footage that stays on your premises unless you choose otherwise.'
  },
  {
    title: 'Hybrid storage becomes normal',
    text: 'A local recorder keeps everything, while selected clips can be backed up to the cloud. You keep control of your footage and still have a copy if the recorder is damaged or stolen.'
  },
  {
    title: 'Cameras go where cables cannot',
    text: 'Solar panels and 4G SIM cards now power cameras reliably on farms, plots and construction sites. More sites are choosing them every year.'
  },
  {
    title: 'Security and privacy are part of the design',
    text: 'Default passwords and open ports are the most common way camera systems are compromised. We change every default, update firmware and limit who can view footage.'
  }
]

/* ---------------------------------------------------------------------------
   Places we protect (home page selector)
--------------------------------------------------------------------------- */
export const places = [
  {
    id: 'homes',
    label: 'Homes',
    title: 'Know who is at the gate before you open the door.',
    text: 'Most homes need cameras in the same few places: the gate, the main door and ground-floor windows. A few well-placed cameras cover them, and the whole family can check in from their phones.',
    setup: [
      'Dual-light bullets on the gate and driveway',
      'A turret over the main door',
      'A Wi-Fi pan-tilt camera indoors if you want one',
      '8-channel PoE recorder with room to add cameras'
    ],
    gains: ['Phone alerts when a person or vehicle approaches', 'Colour video at night with white light', 'Evidence for police and insurance'],
    products: ['tc-c344s-4mp-dual-light-bullet', 'tc-c34xn-4mp-turret', 'tc-r3108-8ch-poe-nvr']
  },
  {
    id: 'shops',
    label: 'Shops and restaurants',
    title: 'Watch the till, the shelves and the stock room from one screen.',
    text: 'Retail cameras reduce theft by customers and staff, settle disputes, and show you busy hours and customer flow. Cameras over counters capture faces and notes clearly.',
    setup: [
      'A turret over each till or counter',
      'Turrets covering the shop floor',
      'A camera on the stock room door',
      'A bullet on the entrance and shutter'
    ],
    gains: ['Fewer losses at the till and on the shelves', 'Clear footage to settle customer disputes', 'Check the shop from home after closing'],
    products: ['tc-c34xn-4mp-turret', 'tc-c35ws-5mp-color-maker-bullet-4mm', 'tc-r3108-8ch-poe-nvr']
  },
  {
    id: 'offices',
    label: 'Offices',
    title: 'Protect people, equipment and records without feeling watched.',
    text: 'Office systems focus on entrances, reception, server rooms and parking. We place cameras on shared areas and away from desks, and set access levels so only authorised people can view footage.',
    setup: [
      'A turret at reception and each entrance',
      'A turret on the server or records room',
      'A 4K bullet on the car park',
      'Recorder with separate admin and viewer accounts'
    ],
    gains: ['Know who entered after hours', 'Protect laptops and stored records', 'Recordings for incident reports'],
    products: ['tc-c34xn-4mp-turret', 'tc-c38ws-8mp-color-maker-bullet-4mm', 'tc-r3108-8ch-poe-nvr']
  },
  {
    id: 'warehouses',
    label: 'Warehouses and factories',
    title: 'Cover loading bays, aisles and the perimeter around the clock.',
    text: 'Large sites need long-range cameras on the fence line and a PTZ that can follow movement across the yard. Tripwire and perimeter rules alert you when someone crosses a line after hours.',
    setup: [
      '4K bullets along the perimeter fence',
      'A panoramic PTZ covering the yard',
      'Turrets over loading bays and aisles',
      'Recorders sized to your camera count'
    ],
    gains: ['Verify deliveries and dispatches', 'Tripwire and perimeter alerts at night', 'Zoom in on vehicles at the far gate'],
    products: ['tc-h366v-6mp-25x-panoramic-aew-ptz', 'tc-c38us-8mp-motorized-color-maker-bullet', 'tc-c38ws-8mp-color-maker-bullet-4mm']
  },
  {
    id: 'schools',
    label: 'Schools and clinics',
    title: 'Safer gates, corridors and waiting areas for children and patients.',
    text: 'Cameras at entrances and shared spaces help staff respond quickly and give parents confidence. We follow strict placement rules: no cameras in washrooms, changing areas or consultation rooms.',
    setup: [
      'Bullets on main and side gates',
      'Turrets in corridors and waiting areas',
      'A camera on the medicine or records store',
      'Recorder with restricted viewing access'
    ],
    gains: ['Control who enters during the day', 'Faster response to incidents', 'Clear privacy rules for staff and visitors'],
    products: ['tc-c34xn-4mp-turret', 'tc-c344s-4mp-dual-light-bullet', 'tc-r3108-8ch-poe-nvr']
  },
  {
    id: 'sites',
    label: 'Construction and farms',
    title: 'Protect equipment and materials where there is no power or internet.',
    text: 'Remote sites often have no mains power or internet, and tools, cable and fuel stay out overnight. Tiandy’s Sunflower solar cameras connect over 4G, track movement, flash red and blue lights and move with you to the next project.',
    setup: [
      '4G solar pan-tilt cameras on site corners',
      'A panoramic PTZ where mains power is available',
      'Red and blue light and sound warnings after hours',
      'Live view and alerts in the EasyLive Plus app'
    ],
    gains: ['No trenching or mains connection', 'Live view anywhere with mobile signal', 'Reuse cameras on every new site'],
    products: ['tc-h363u-6mp-4g-solar-pt', 'tc-h366v-6mp-25x-panoramic-aew-ptz', 'tc-c344s-4mp-dual-light-bullet']
  }
]

/* ---------------------------------------------------------------------------
   How we work: a genuine sequence, so it is numbered
--------------------------------------------------------------------------- */
export const processIntro = {
  eyebrow: 'How we work',
  title: 'From first message to years of support',
  text: 'Six steps, the same for a two-camera home or a forty-camera factory.'
}

export const process = [
  {
    icon: 'whatsapp',
    title: 'Tell us about your property',
    summary: 'Send a message on WhatsApp with the type of property and what you want to see.',
    points: ['Your type of property', 'What you want to see', 'Photos of your entrances', 'A rough idea of the setup straight away']
  },
  {
    icon: 'pin',
    title: 'Free site survey',
    summary: 'A technician visits your property and marks every camera position with you.',
    points: ['Entry points and lighting', 'Cable routes and power', 'Mobile signal', 'Camera positions marked with you']
  },
  {
    icon: 'file',
    title: 'Clear quotation',
    summary: 'You get a camera plan and an itemised price, with no pressure to decide on the spot.',
    points: ['A camera plan for your property', 'How many days of recording you will have', 'An itemised price', 'No pressure to decide on the spot']
  },
  {
    icon: 'tool',
    title: 'Clean installation',
    summary: 'Our own technicians install the system and test it thoroughly before we leave.',
    points: ['Concealed cabling', 'Sealed outdoor joints', 'Every angle tested by day and at night', 'Installed by our own technicians']
  },
  {
    icon: 'phone',
    title: 'Handover and app setup',
    summary: 'We set up the app on your phones and show you how to use your system.',
    points: ['App set up on your phones', 'User accounts created', 'Every default password changed', 'How to find and export footage']
  },
  {
    icon: 'headset',
    title: 'Support after installation',
    summary: 'Ongoing support keeps the system recording properly for years.',
    points: ['Questions answered on WhatsApp', 'Maintenance visits', 'Hard drive health checks', 'Firmware updates']
  }
]

/* ---------------------------------------------------------------------------
   Value a camera system adds
--------------------------------------------------------------------------- */
export const values = [
  {
    icon: 'eye',
    title: 'Deterrence',
    text: 'Visible cameras make a property a harder target. Most people looking for an easy opportunity move on rather than be recorded.'
  },
  {
    icon: 'film',
    title: 'Evidence',
    text: 'Clear, time-stamped footage supports police reports, insurance claims and disputes with customers or contractors.'
  },
  {
    icon: 'phone',
    title: 'Remote view',
    text: 'Check your home, shop or site from your phone, wherever you are. Share access with family members or managers.'
  },
  {
    icon: 'bell',
    title: 'Smart alerts',
    text: 'Person and vehicle detection means your phone buzzes for real events, not for cats, rain or passing headlights.'
  },
  {
    icon: 'chart',
    title: 'Better operations',
    text: 'See when deliveries arrive, when staff open and close, and which hours are busiest. Footage helps you run the business, not just guard it.'
  },
  {
    icon: 'heart',
    title: 'Care for people',
    text: 'Look in on children, elderly parents or workers on a remote site, and speak to them through the camera if needed.'
  }
]

/* ---------------------------------------------------------------------------
   FAQs
--------------------------------------------------------------------------- */
export const faqs = [
  {
    q: 'How many cameras do I need?',
    a: 'Start with every way into the property: gates, doors, ground-floor windows and parking. A typical house needs 3 to 5 cameras, a small shop 4 to 6, and a warehouse 8 or more. The free site survey gives you an exact number.'
  },
  {
    q: 'How long is footage kept?',
    a: 'It depends on the number of cameras, resolution and hard drive size. As a guide, four 4MP cameras on a 2 TB drive keep about two weeks of continuous recording. Recording only when there is motion can stretch that to a month or more. Older footage is overwritten automatically.'
  },
  {
    q: 'Will the cameras keep recording during a power cut?',
    a: 'Yes, if you add a backup power supply (UPS) for the recorder and network switch. For long outages or remote sites, solar-powered 4G cameras keep running without mains power at all.'
  },
  {
    q: 'Can I watch the cameras on my phone?',
    a: 'Yes. We install the app on your phones during handover and set up separate accounts for each family member or manager, so you can control who sees what.'
  },
  {
    q: 'Wired or wireless cameras: which is better?',
    a: 'Wired PoE cameras are the most reliable because one cable carries power and video. Wi-Fi cameras suit indoor spaces and small homes. 4G cameras work where there is no internet at all. Many systems mix all three.'
  },
  {
    q: 'Is it legal to record on my property?',
    a: 'In most places you can record your own property, but rules differ by country. Point cameras at your own space rather than into neighbours’ homes, put up a sign saying CCTV is in use, and keep footage only as long as you need it. We can advise on placement during the survey.'
  },
  {
    q: 'Which app do I use to watch my Tiandy cameras?',
    a: 'Tiandy cameras and recorders work with the free EasyLive Plus app on Android and iOS. We install it during handover, add your cameras and show you how to view live video, play back recordings and save clips.'
  },
  {
    q: 'Do you service cameras you did not install?',
    a: 'Yes. We can inspect, repair, re-angle or upgrade an existing system, and often reuse its cabling to keep costs down.'
  }
]
