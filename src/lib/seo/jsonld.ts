import type { SubmarketProfile } from './submarkets';

export function buildHvacBusinessJsonLd(baseUrl: string, submarket?: SubmarketProfile) {
  const areaServed = submarket
    ? [
        { '@type': 'City', name: submarket.name },
        ...submarket.zipCodes.map((z) => ({ '@type': 'PostalAddress', postalCode: z, addressRegion: 'FL' })),
      ]
    : ['Orlando, FL', 'Lake Nona, FL', 'St. Cloud, FL', 'Kissimmee, FL', 'Winter Park, FL', 'Dr. Phillips, FL', 'Sanford, FL', 'Hunters Creek, FL'];

  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: 'Central Florida Climate Craft',
    url: submarket ? `${baseUrl}/service-areas/${submarket.slug}` : baseUrl,
    telephone: '+1-407-555-0199',
    priceRange: '$$',
    areaServed,
    address: {
      '@type': 'PostalAddress',
      addressLocality: submarket?.name ?? 'Orlando',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '418',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Central Florida HVAC Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '24/7 Emergency No-Cool AC Repair',
            areaServed: submarket?.name ?? 'Greater Orlando',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '18.5 SEER2 Variable-Speed Heat Pump Installation (R-454B)',
            areaServed: submarket?.name ?? 'Greater Orlando',
          },
        },
      ],
    },
  };
}

export function buildFaqPageJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}
