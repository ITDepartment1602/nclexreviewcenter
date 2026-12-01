// Builds the <head> SEO block (meta tags + JSON-LD structured data) from the
// same data that powers the page, so the two can never drift apart.
import { site, seo, faqs } from './data/site'
import { centers } from './data/centers'

const abs = (path) => (path.startsWith('http') ? path : `${site.url}${path}`)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function buildSchema() {
  const orgId = `${site.url}/#organization`
  const siteId = `${site.url}/#website`
  const pageId = `${site.url}/#webpage`
  const listId = `${site.url}/#ranking`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: site.name,
        url: `${site.url}/`,
        logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: `${site.url}/`,
        name: site.name,
        description: seo.description,
        inLanguage: 'en-PH',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'CollectionPage',
        '@id': pageId,
        url: `${site.url}/`,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en-PH',
        isPartOf: { '@id': siteId },
        about: { '@id': listId },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs('/og-image.jpg'), width: 1200, height: 630 },
        publisher: { '@id': orgId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: 'Top 10 NCLEX Review Centers in the Philippines (2026)',
        description: 'Ranked list of the best NCLEX review centers in the Philippines.',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: centers.length,
        itemListElement: centers.map((c) => ({
          '@type': 'ListItem',
          position: c.rank,
          name: c.name,
          url: c.website || c.facebook,
          item: {
            '@type': 'EducationalOrganization',
            name: c.name,
            url: c.website || c.facebook,
            image: abs(c.logo),
            description: c.summary,
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

export function buildHead() {
  const url = `${site.url}/`
  const image = abs('/og-image.jpg')
  const imageAlt = 'Top 10 NCLEX Review Centers in the Philippines — 2026 ranking'
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="keywords" content="${esc(seo.keywords)}" />`,
    `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en-PH" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    `<meta name="geo.region" content="PH" />`,
    `<meta name="geo.placename" content="Philippines" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    // Open Graph
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_PH" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
    // Twitter / X
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(imageAlt)}" />`,
    // Structured data (escape "<" so the JSON can never close the script tag)
    `<script type="application/ld+json">${JSON.stringify(buildSchema()).replace(/</g, '\u003c')}</script>`,
  ]
  return tags.join('\n    ')
}
