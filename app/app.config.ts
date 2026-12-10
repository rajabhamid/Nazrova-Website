/**
 * Nazrova site settings.
 * Change these values to update contact details everywhere on the website.
 */
export default defineAppConfig({
  site: {
    name: 'Nazrova',
    descriptor: 'A security services & solutions group',
    tagline: 'We see what others miss.',
    services: ['Advanced security', 'Smart surveillance', 'Total protection'],
    url: 'https://www.nazrova.com',

    // WhatsApp Business number in international format, digits only.
    // Example: country code 44 + number 7700900123 -> '447700900123'
    whatsappNumber: '15550001234',

    // Shown on the contact page and footer (the address shows on the contact page only)
    phoneDisplay: '+1 555 000 1234',
    phoneHref: '+15550001234',
    email: 'info@nazrova.com',
    address: 'Office 12, Example Business Centre, Your City',
    // Opening hours. Lines marked footer: false show on the contact page only.
    hours: [
      { days: 'Monday to Saturday', time: '9:00 am to 7:00 pm', footer: true },
      { days: 'Sunday', time: 'Emergency support only', footer: false }
    ],

    // Paste a Google Maps "Embed a map" src URL here to show a live map on the contact page.
    mapEmbedUrl: '',

    // Paste your page links here. Empty ones are hidden from the footer.
    social: {
      facebook: '',
      instagram: '',
      linkedin: '',
      youtube: ''
    }
  }
})
