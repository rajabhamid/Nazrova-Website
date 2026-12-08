/**
 * Builds wa.me links that open a chat with the Nazrova WhatsApp Business account,
 * optionally with a pre-filled message.
 */
export function useWhatsApp() {
  const { site } = useAppConfig()

  const number = String(site.whatsappNumber).replace(/\D/g, '')

  function link(message?: string) {
    const base = `https://wa.me/${number}`
    return message ? `${base}?text=${encodeURIComponent(message)}` : base
  }

  function productMessage(productName: string) {
    return `Hi Nazrova, I'm interested in the ${productName}. Could you share the price, availability and installation details?`
  }

  return { link, productMessage, number }
}
