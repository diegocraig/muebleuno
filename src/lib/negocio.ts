// Datos públicos del negocio, en un solo lugar. Los usan el JSON-LD de la home,
// /llms.txt, las versiones Markdown para agentes y la página de privacidad.
// Deben coincidir con lo que muestran /contacto y el Footer.
import { SITE_NAME, SITE_URL } from '@/lib/seo'

export const NEGOCIO = {
  nombre: SITE_NAME,
  url: SITE_URL,
  descripcion:
    'Fábrica de muebles en El Palomar, Buenos Aires. Diseñamos, producimos y vendemos nuestros propios muebles ' +
    'para cocina, baño, living, dormitorio, comedor y oficina, además de muebles a medida. ' +
    'Precio de fábrica, envíos a todo el país y pago en cuotas.',
  email: 'ventas@muebleuno.com',
  // WhatsApp (solo mensajes), en formato internacional
  whatsapp: [
    { e164: '+5491126484463', visible: '11 2648-4463' },
    { e164: '+5491173670283', visible: '11 7367-0283' },
  ],
  direccion: {
    calle: 'Doidamia Palacios 1468',
    localidad: 'El Palomar',
    provincia: 'Buenos Aires',
    codigoPostal: '1684',
    pais: 'AR',
    mapa: 'https://maps.app.goo.gl/Qd5kPuSHchmWTmFi9',
  },
  horarios: [
    { dias: 'Lunes a Viernes', texto: '8:00 a 12:00 hs y 14:00 a 17:00 hs' },
    { dias: 'Sábados', texto: '9:00 a 12:30 hs' },
  ],
  redes: [
    'https://www.instagram.com/muebleuno_/',
    'https://www.facebook.com/uno.mueble1',
  ],
} as const

export const direccionCompleta = () =>
  `${NEGOCIO.direccion.calle}, ${NEGOCIO.direccion.localidad}, ${NEGOCIO.direccion.provincia}, Argentina`

const DIAS_SEMANA = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const direccionPostal = {
  '@type': 'PostalAddress',
  streetAddress: NEGOCIO.direccion.calle,
  addressLocality: NEGOCIO.direccion.localidad,
  addressRegion: NEGOCIO.direccion.provincia,
  postalCode: NEGOCIO.direccion.codigoPostal,
  addressCountry: NEGOCIO.direccion.pais,
}

const puntoDeContacto = {
  '@type': 'ContactPoint',
  contactType: 'customer service',
  telephone: NEGOCIO.whatsapp[0].e164,
  email: NEGOCIO.email,
  areaServed: 'AR',
  availableLanguage: ['Spanish'],
}

/** JSON-LD de identidad del negocio para la home (un objeto por <script>). */
export function jsonLdNegocio(): Record<string, unknown>[] {
  const logo = `${SITE_URL}/logo.png`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: NEGOCIO.nombre,
      url: SITE_URL,
      logo,
      image: logo,
      description: NEGOCIO.descripcion,
      email: NEGOCIO.email,
      telephone: NEGOCIO.whatsapp[0].e164,
      address: direccionPostal,
      contactPoint: [puntoDeContacto],
      sameAs: [...NEGOCIO.redes],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FurnitureStore',
      '@id': `${SITE_URL}/#store`,
      name: NEGOCIO.nombre,
      url: SITE_URL,
      image: logo,
      description: NEGOCIO.descripcion,
      email: NEGOCIO.email,
      telephone: NEGOCIO.whatsapp[0].e164,
      address: direccionPostal,
      hasMap: NEGOCIO.direccion.mapa,
      currenciesAccepted: 'ARS',
      areaServed: { '@type': 'Country', name: 'Argentina' },
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: DIAS_SEMANA, opens: '08:00', closes: '12:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: DIAS_SEMANA, opens: '14:00', closes: '17:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '12:30' },
      ],
      sameAs: [...NEGOCIO.redes],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: NEGOCIO.nombre,
      url: SITE_URL,
      inLanguage: 'es-AR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ]
}
