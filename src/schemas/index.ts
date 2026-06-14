/**
 * JSON-LD Schema Definitions (Schema.org)
 * ========================================
 * Structured data for SEO and AEO (Answer Engine Optimization).
 * These schemas help Google, Bing, ChatGPT Search, Perplexity AI,
 * and Google SGE understand and surface your content.
 *
 * TODO: Replace placeholder values marked with [REPLACE] with real data.
 */

import { SITE_URL, SITE_NAME } from '@/components/SEO';

// ═══════════════════════════════════════════════════════════════════════
// 1. ORGANIZATION SCHEMA
// ═══════════════════════════════════════════════════════════════════════
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: 'RevouGC UGC Agency',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    'RevouGC is a premium UGC (User Generated Content) and creator marketing agency helping local and D2C brands grow through authentic content.',
  foundingDate: '2024', // [REPLACE] with actual founding year
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'info@revougc.tech',
    contactType: 'customer service',
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: [
    'https://www.instagram.com/revougc', // [REPLACE] with actual social URLs
    'https://www.linkedin.com/company/revougc',
    'https://www.youtube.com/@revougc',
    'https://twitter.com/RevouGC',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
    addressLocality: 'India', // [REPLACE] with specific city
  },
};

// ═══════════════════════════════════════════════════════════════════════
// 2. LOCAL BUSINESS SCHEMA
// ═══════════════════════════════════════════════════════════════════════
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'RevouGC — UGC Marketing Agency',
  description:
    'Premium UGC and creator marketing agency for local businesses and D2C brands across India. We create authentic content that drives foot traffic, engagement, and revenue.',
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  telephone: '+91-XXXXXXXXXX', // [REPLACE] with actual phone
  email: 'info@revougc.tech',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '', // [REPLACE] with actual address
    addressLocality: 'India', // [REPLACE] with specific city
    addressRegion: '', // [REPLACE] e.g., "Maharashtra"
    postalCode: '', // [REPLACE]
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '', // [REPLACE] with actual coordinates
    longitude: '', // [REPLACE]
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '10:00',
      closes: '16:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '120',
    bestRating: '5',
    worstRating: '1',
  },
};

// ═══════════════════════════════════════════════════════════════════════
// 3. WEBSITE SCHEMA (with SearchAction for Sitelinks Search Box)
// ═══════════════════════════════════════════════════════════════════════
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  description:
    'RevouGC — Premium UGC & creator marketing platform connecting brands with authentic creators.',
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
    },
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

// ═══════════════════════════════════════════════════════════════════════
// 4. FAQ PAGE SCHEMA
// ═══════════════════════════════════════════════════════════════════════
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is UGC and why does my brand need it?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UGC (User Generated Content) is authentic content created by real people — not polished studio ads. It builds trust, improves engagement, and performs better in paid campaigns because audiences relate to it. Brands using UGC see 4x higher CTR and 50% lower CPA on average.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is iGC content and how is it different from UGC?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'iGC stands for In-house / Influencer Generated Content. Unlike standard UGC, our iGC creators physically visit your location (café, salon, gym) and create authentic content from the real customer experience, making it more genuine and engaging.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does UGC content creation cost at RevouGC?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UGC plans at RevouGC start from ₹999. We offer monthly packages and one-time options depending on your needs. All plans include full usage rights so you can use the content across ads, social media, and your website.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does UGC content delivery take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For local brands: 7–12 days from the store visit. For online/D2C brands: 7–14 days from when we assign a creator. Rush delivery options are available for time-sensitive campaigns.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can UGC guarantee increased sales for my business?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UGC significantly improves trust, engagement, and ad performance, but sales depend on your complete funnel (ads, offer, landing page, etc). UGC helps with the content layer — the most important component of converting traffic. Paired with paid ads, results accelerate significantly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I get full usage rights for the UGC content?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Full usage rights are included with all RevouGC plans. You can use the content for Meta Ads, Google Ads, social media posts, website, landing pages, and any other marketing purpose without additional licensing fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'What types of businesses does RevouGC work with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'RevouGC works with both local and online businesses. For local brands: cafés, restaurants, salons, gyms, clinics, real estate, and coaching centers. For online brands: skincare, fashion, electronics, Amazon sellers, apps, courses, and SaaS companies.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do UGC creators need to have a large follower count?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. UGC is about authentic content quality, not follower counts. Our creators are trained for high-quality content creation, not influencing. That said, our iGC creators often have decent followings as a bonus, providing organic reach alongside ad-ready content.',
      },
    },
  ],
};

// ═══════════════════════════════════════════════════════════════════════
// 5. BREADCRUMB LIST SCHEMA (Page-specific)
// ═══════════════════════════════════════════════════════════════════════
export function createBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

// ═══════════════════════════════════════════════════════════════════════
// 6. SERVICE SCHEMAS
// ═══════════════════════════════════════════════════════════════════════
export const ugcServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'UGC Content Creation',
  name: 'UGC Content Creation for Brands',
  description:
    'Professional User Generated Content creation for local businesses and D2C brands. Includes product demos, voice-over UGC, ad-style reels, and in-store content.',
  provider: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'UGC Plans',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Local Brand UGC Package',
          description:
            'In-store UGC content creation with real store visit. Perfect for cafés, salons, gyms, and restaurants.',
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '999',
          priceCurrency: 'INR',
          unitText: 'starting from',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'D2C Brand UGC Package',
          description:
            'Product demo, voice-over, and ad-style UGC content for online brands. Full usage rights included.',
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '999',
          priceCurrency: 'INR',
          unitText: 'starting from',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website Design & Development',
          description:
            'High-performance web applications with React, Next.js, and modern frameworks. Includes Figma design, frontend development, and performance optimization.',
        },
      },
    ],
  },
};

// ═══════════════════════════════════════════════════════════════════════
// 7. PRODUCT/PRICING SCHEMA
// ═══════════════════════════════════════════════════════════════════════
export const pricingSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'RevouGC UGC Content Plans',
  description:
    'Premium UGC content creation plans for local and online brands. Plans start from ₹999 with full usage rights.',
  brand: {
    '@type': 'Brand',
    name: SITE_NAME,
  },
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '999',
    highPrice: '9999',
    priceCurrency: 'INR',
    offerCount: '3',
    availability: 'https://schema.org/InStock',
  },
};

// ═══════════════════════════════════════════════════════════════════════
// 8. WEBPAGE SCHEMA (Per-page)
// ═══════════════════════════════════════════════════════════════════════
export function createWebPageSchema(
  pageName: string,
  pageDescription: string,
  pagePath: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageName,
    description: pageDescription,
    url: `${SITE_URL}${pagePath}`,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}

// -----------------------------------------------------------------------
// Niche + location schema pack for easy React Helmet usage.
// -----------------------------------------------------------------------

export interface NicheFaqItem {
  question: string;
  answer: string;
}

export interface NicheSchemaInput {
  businessName: string;
  niche: string;
  city: string;
  countryCode: string;
  businessPhone: string;
  businessEmail: string;
  businessUrl?: string;
  serviceName: string;
  serviceDescription: string;
  primaryKeyword: string;
  faqItems: NicheFaqItem[];
}

export function createNicheSchemaPack(input: NicheSchemaInput) {
  const {
    businessName,
    niche,
    city,
    countryCode,
    businessPhone,
    businessEmail,
    businessUrl = SITE_URL,
    serviceName,
    serviceDescription,
    primaryKeyword,
    faqItems,
  } = input;

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessName,
    url: businessUrl,
    image: `${businessUrl}/og-image.jpg`,
    telephone: businessPhone,
    email: businessEmail,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city,
      addressCountry: countryCode,
    },
    areaServed: {
      '@type': 'City',
      name: city,
    },
    knowsAbout: [primaryKeyword, niche, `${niche} in ${city}`],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.slice(0, 5).map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${businessUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: niche,
        item: `${businessUrl}/${niche.toLowerCase().replace(/\s+/g, '-')}`,
      },
    ],
  };

  const websiteWithSearch = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: businessName,
    url: businessUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${businessUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: niche,
    description: serviceDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: businessName,
      url: businessUrl,
    },
    areaServed: {
      '@type': 'City',
      name: city,
    },
  };

  return {
    localBusiness,
    faqPage,
    breadcrumbList,
    websiteWithSearch,
    service,
    allSchemas: [localBusiness, faqPage, breadcrumbList, websiteWithSearch, service],
  };
}

export const sampleNicheSchemaConfig: NicheSchemaInput = {
  businessName: '[CLIENT_BUSINESS_NAME]',
  niche: '[NICHE]',
  city: '[CITY]',
  countryCode: 'US',
  businessPhone: '[CLIENT_PHONE]',
  businessEmail: '[CLIENT_EMAIL]',
  serviceName: '[PRIMARY_SERVICE_NAME]',
  serviceDescription: '[SERVICE_DESCRIPTION]',
  primaryKeyword: '[MAIN_KEYWORD]',
  faqItems: [
    {
      question: '[FAQ_1_QUESTION]',
      answer: '[FAQ_1_ANSWER]',
    },
    {
      question: '[FAQ_2_QUESTION]',
      answer: '[FAQ_2_ANSWER]',
    },
    {
      question: '[FAQ_3_QUESTION]',
      answer: '[FAQ_3_ANSWER]',
    },
    {
      question: '[FAQ_4_QUESTION]',
      answer: '[FAQ_4_ANSWER]',
    },
    {
      question: '[FAQ_5_QUESTION]',
      answer: '[FAQ_5_ANSWER]',
    },
  ],
};
