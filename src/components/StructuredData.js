import { business, contact, tourImages } from '@/lib/siteConfig'

const baseUrl = 'https://miravallesexpedition.com'

export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: business.name,
        url: baseUrl,
        inLanguage: 'es-CR',
        publisher: { '@id': `${baseUrl}/#business` }
      },
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#business`,
        name: business.name,
        url: baseUrl,
        logo: `${baseUrl}${tourImages.logo}`,
        telephone: contact.phoneDisplay,
        email: contact.email,
        areaServed: 'Fortuna de Bagaces, Guanacaste, Costa Rica',
        description: 'Escapadas con hospedaje y actividades en la zona de Miravalles.'
      }
    ]
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
