export const STORE_CONFIG = {
  name: 'Flow Hakuna Store',
  whatsapp: '+56940242671',
  whatsappDisplay: '+56 9 4024 2671',
  address: 'Av. Bernardo O\'Higgins 1065, local 55',
  location: 'Boulevard Talagante, Talagante, Chile',
  instagram: 'flow_hakuna_oficial',
  description: 'Tienda urbana y streetwear en Talagante',
}

export function buildWhatsAppUrl(productName: string): string {
  const message = encodeURIComponent(
    `Hola! Me interesa este producto: ${productName}. ¿Está disponible?`
  )
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${message}`
}

export function buildWhatsAppGeneralUrl(): string {
  const message = encodeURIComponent(
    'Hola! Quiero consultar sobre los productos de Flow Hakuna Store.'
  )
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${message}`
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price)
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}
