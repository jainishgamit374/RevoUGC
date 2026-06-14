# SEO and AEO Implementation Report

Date: 26 April 2026
Project: RevouGC Website (React + Vite frontend, Express-ready backend snippets)

## Project Details (Client Input Required)

Fill these before final delivery:

- Website type: [FILL_WEBSITE_TYPE]
- Client niche or industry: [FILL_NICHE]
- Target location: [FILL_LOCATION]
- Target audience: [FILL_AUDIENCE]
- Main keyword: [FILL_MAIN_KEYWORD]
- Rendering method: [FILL_SPA_OR_SSR]
- Hosting platform: [FILL_VERCEL_AWS_DIGITALOCEAN_NETLIFY]
- Client phone: [FILL_PHONE]
- Client email: [FILL_EMAIL]
- Google Search Console verification code: [FILL_GSC_CODE]
- GA4 measurement ID: [FILL_GA4_ID]

---

## Task 1. Technical SEO

### 1.1 Express sitemap.xml generator

File: server/seo/sitemap.js

```js
const { SITE_URL, SEO_PAGES } = require("../config/seo.config");

function getIsoDate() {
  return new Date().toISOString().split("T")[0];
}

function buildSitemapXml(pages = SEO_PAGES) {
  const urlNodes = pages
    .map((page) => {
      return `
  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${getIsoDate()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>`;
}

function sitemapHandler(req, res) {
  const sitemapXml = buildSitemapXml();
  res.setHeader("Content-Type", "application/xml; charset=UTF-8");
  res.status(200).send(sitemapXml);
}

module.exports = {
  buildSitemapXml,
  sitemapHandler,
};
```

### 1.2 robots.txt generator

File: server/seo/robots.js

```js
const { SITE_URL } = require("../config/seo.config");

function buildRobotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /login
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /admin
Disallow: /login

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function robotsHandler(req, res) {
  res.setHeader("Content-Type", "text/plain; charset=UTF-8");
  res.status(200).send(buildRobotsTxt());
}

module.exports = {
  buildRobotsTxt,
  robotsHandler,
};
```

### 1.3 Canonical tags with react-helmet-async

File: src/components/SEO.tsx

```tsx
const canonicalUrl = toAbsoluteUrl(canonical);
{canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
```

### 1.4 Gzip compression middleware (Express)

File: server/middleware/compression.js

```js
const compression = require("compression");

const compressionMiddleware = compression({
  threshold: 1024,
  level: 6,
  filter: (req, res) => {
    if (req.headers["x-no-compression"]) {
      return false;
    }
    return compression.filter(req, res);
  },
});

module.exports = {
  compressionMiddleware,
};
```

### 1.5 301 redirects in Express

File: server/index.js

```js
app.get("/home", (req, res) => res.redirect(301, "/"));
app.get("/index", (req, res) => res.redirect(301, "/"));
app.get("/services/ugc", (req, res) => res.redirect(301, "/online-brands"));
app.get("/services/local", (req, res) => res.redirect(301, "/local-brands"));
```

---

## Task 2. On-Page SEO Component

Implemented reusable SEO head manager with dynamic page props.

File: src/components/SEO.tsx

```tsx
interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article" | "product";
  twitterCard?: "summary" | "summary_large_image";
  schema?: Record<string, unknown> | Record<string, unknown>[];
  keywords?: string;
  noIndex?: boolean;
  locale?: string;
  author?: string;
}

<Helmet prioritizeSeoTags>
  <title>{formattedTitle}</title>
  <meta name="description" content={description} />
  {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

  <meta property="og:type" content={ogType} />
  <meta property="og:title" content={formattedTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={ogImageUrl} />

  <meta name="twitter:card" content={twitterCard} />
  <meta name="twitter:title" content={formattedTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImageUrl} />

  {schema && (
    <script type="application/ld+json">
      {JSON.stringify(Array.isArray(schema) ? schema : [schema])}
    </script>
  )}
</Helmet>
```

Usage example:

```tsx
<SEO
  title="UGC for Local Brands in India"
  description="Creator-led store visit content for cafes, salons, gyms, and clinics."
  canonical="/local-brands"
  keywords="ugc for local business, ugc agency india"
  schema={yourPageSchemas}
/>
```

---

## Task 3. Schema Markup (JSON-LD)

Implemented configurable schema pack generator for niche + city.

File: src/schemas/index.ts

```ts
export function createNicheSchemaPack(input: NicheSchemaInput) {
  const localBusiness = { ... };
  const faqPage = { ... }; // exactly 5 FAQs from input
  const breadcrumbList = { ... };
  const websiteWithSearch = { ... }; // SearchAction included
  const service = { ... };

  return {
    localBusiness,
    faqPage,
    breadcrumbList,
    websiteWithSearch,
    service,
    allSchemas: [localBusiness, faqPage, breadcrumbList, websiteWithSearch, service],
  };
}
```

React Helmet usage:

```tsx
const schemas = createNicheSchemaPack({
  businessName: "[FILL_BUSINESS_NAME]",
  niche: "[FILL_NICHE]",
  city: "[FILL_CITY]",
  countryCode: "US",
  businessPhone: "[FILL_PHONE]",
  businessEmail: "[FILL_EMAIL]",
  serviceName: "[FILL_SERVICE_NAME]",
  serviceDescription: "[FILL_SERVICE_DESC]",
  primaryKeyword: "[FILL_MAIN_KEYWORD]",
  faqItems: [
    { question: "[FAQ1]", answer: "[A1]" },
    { question: "[FAQ2]", answer: "[A2]" },
    { question: "[FAQ3]", answer: "[A3]" },
    { question: "[FAQ4]", answer: "[A4]" },
    { question: "[FAQ5]", answer: "[A5]" },
  ],
});

<SEO title="[PAGE_TITLE]" schema={schemas.allSchemas} />
```

---

## Task 4. Performance Optimization

### 4.1 React lazy loading

Already implemented for routes and sections.

```tsx
const LocalBrands = lazy(() => import("./pages/LocalBrands"));
const OnlineBrands = lazy(() => import("./pages/OnlineBrands"));

<Suspense fallback={<div className="min-h-screen bg-background" />}>
  <Routes>{/* routes */}</Routes>
</Suspense>
```

### 4.2 Express caching headers middleware

File: server/middleware/cacheHeaders.js

```js
function cacheHeaders(req, res, next) {
  const isStaticAsset = /\.(?:js|css|png|jpe?g|webp|svg|gif|ico|woff2?)$/i.test(req.path);

  if (isStaticAsset) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  } else {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600, stale-while-revalidate=86400");
  }

  next();
}
```

### 4.3 Image optimization (WebP + lazy loading)

File: src/components/ui/OptimizedImage.tsx

```tsx
<picture>
  <source srcSet={webpSrc} type="image/webp" sizes={sizes} />
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    fetchPriority="auto"
  />
</picture>
```

### 4.4 Analyze and reduce bundle size

Script added: package.json

```json
"analyze:bundle": "npm run build && node scripts/analyze-bundle.mjs"
```

Run:

```bash
npm run analyze:bundle
```

The script reports large chunks and flags files over 200 KB for splitting.

Target guidance for CWV and PageSpeed:

- Keep LCP image under 120 KB where possible
- Keep initial JS under 180 KB gzip for landing route
- Keep CLS below 0.1 by preserving image dimensions
- Keep TBT low by deferring non-critical animations

---

## Task 5. AEO Optimization

### 5.1 5 FAQ sections in JSX + schema markup

File: src/components/sections/AEOFAQ.tsx

```tsx
const aiFaqs = [
  { question: "What is the best UGC agency in India for local and D2C brands?", answer: "..." },
  { question: "How does UGC improve ad performance for ecommerce and SaaS brands?", answer: "..." },
  { question: "How much does UGC video production cost in India?", answer: "..." },
  { question: "How fast can RevouGC deliver UGC videos?", answer: "..." },
  { question: "Can RevouGC handle both local business visits and online product UGC?", answer: "..." },
];

<Helmet>
  <script type="application/ld+json">{JSON.stringify(aeoFaqSchema)}</script>
</Helmet>
```

### 5.2 llms.txt

File updated: public/llms.txt

Contains:

- core business entities
- service summary
- AI-answer-friendly FAQs
- key URLs and contact facts

### 5.3 Entity-rich About page content

File: src/pages/About.tsx

Added:

- explicit entity descriptions (UGC, iGC, D2C, performance creatives)
- schema pack injection through SEO component
- structured AEO FAQ section

### 5.4 10 question-based H2 headings

Implemented list in About page:

1. What is UGC marketing and why does it work in India?
2. How can local businesses use creator content to increase footfall?
3. What kind of UGC videos convert best for D2C brands?
4. How much should a brand invest in monthly UGC production?
5. How quickly can brands launch paid ads with UGC assets?
6. What is the difference between influencer marketing and UGC?
7. How can SaaS companies use creator-led videos for demos?
8. How does RevouGC maintain quality across creators?
9. Can UGC content improve both CTR and conversion rate?
10. What KPIs should brands track after publishing UGC campaigns?

---

## Task 6. Keyword Strategy

### 6.1 20 long-tail keywords (replace with final niche/location)

1. best [niche] service in [city]
2. affordable [niche] company in [city]
3. top rated [niche] provider near [city]
4. [niche] specialist for small businesses in [city]
5. [niche] agency for startups in [city]
6. local [niche] consultant in [city]
7. [niche] solutions for ecommerce in [city]
8. [niche] services with fast delivery in [city]
9. trusted [niche] expert in [city]
10. [niche] service packages in [city]
11. [niche] company with verified reviews in [city]
12. [niche] strategy for lead generation in [city]
13. [niche] optimization services in [city]
14. [niche] implementation partner in [city]
15. [niche] campaign management in [city]
16. [niche] monthly plans in [city]
17. [niche] agency for local brands in [city]
18. [niche] services for online businesses in [city]
19. [niche] experts for conversion growth in [city]
20. [niche] performance marketing support in [city]

### 6.2 Keyword placement map

- Title tag: Primary long-tail keyword + brand
- H1: Main service keyword + location
- Meta description: Main keyword + benefit + CTA
- URL slug: keyword-focused and short
- First 100 words: include primary keyword naturally
- H2 headings: question-based keyword variations
- Image alt text: descriptive keyword phrase
- Internal links anchor text: relevant supporting keyword

### 6.3 SEO-optimized homepage hero JSX

```tsx
<section aria-label="Homepage hero">
  <h1>UGC Agency India for Local Brands and D2C Growth</h1>
  <p>
    We create creator-led user generated content that improves trust,
    click-through rate, and conversions for brands across India.
  </p>
  <a href="/about">Explore Services</a>
</section>
```

---

## Task 7. Analytics Setup

### 7.1 GA4 installation code for React

Files:

- src/lib/analytics.ts
- src/App.tsx
- index.html

Route tracking:

```tsx
function TrackPageViews() {
  const location = useLocation();

  useEffect(() => {
    pageView(`${location.pathname}${location.search}`, document.title);
  }, [location.pathname, location.search]);

  return null;
}
```

Environment variable required:

```env
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 7.2 Google Search Console verification meta tag

File: index.html

```html
<meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE_HERE" />
```

### 7.3 Custom 404 page with SEO tags

File: src/pages/NotFound.tsx

Includes:

- `<SEO title="Page Not Found" noIndex={true} />`
- clean fallback CTA to return home

---

## Task 8. Pre-Launch Audit Checklist

### Technical and SEO checklist

- Verify canonical URL on every indexed page
- Verify all page titles are unique and under 60 chars
- Verify all meta descriptions are unique and under 160 chars
- Validate JSON-LD in Rich Results Test
- Confirm sitemap.xml returns HTTP 200
- Confirm robots.txt returns HTTP 200
- Confirm no blocked critical pages in robots.txt
- Check redirects return HTTP 301 (not 302)
- Check 404 page returns proper status on server
- Confirm GA4 receives page_view events for route changes
- Confirm GSC verification meta tag is correct
- Confirm Core Web Vitals pass on mobile and desktop

### Tools for validation

- Google Search Console
- Google Rich Results Test
- Google PageSpeed Insights
- Lighthouse (Chrome DevTools)
- GTmetrix
- WebPageTest
- Schema.org validator
- Ahrefs or Semrush site audit (optional)

### Submit sitemap to Google Search Console

1. Open Google Search Console.
2. Select the verified property.
3. Go to Sitemaps.
4. Enter `https://[your-domain]/sitemap.xml`.
5. Click Submit.
6. Recheck status after crawl processing.

---

## Task 9. Client Handoff Summary (Non-Technical)

### What was implemented

Your website now has a complete search visibility foundation for both classic search engines and AI answer engines.

- Search engines can crawl and understand your site better through improved sitemap and robots setup.
- Every page now has optimized metadata for higher click-through potential.
- Structured schema has been added so your business information, services, and FAQs can appear in richer search results.
- Performance improvements were added to support faster loading and better user experience.
- AI-focused content layers were added to improve visibility in platforms such as ChatGPT Search, Perplexity, and Google SGE.
- Analytics and verification setup is in place so growth can be measured and improved continuously.

### Expected results timeline

- Weeks 1 to 2: Search engines recrawl and refresh page metadata and schema.
- Weeks 3 to 6: Long-tail pages begin earning more impressions and clicks.
- Weeks 6 to 10: Better FAQ and entity understanding improves rich result opportunities.
- Weeks 10+: Continued gains as authority builds from content consistency, internal links, and backlinks.

### Ongoing recommendation

Publish one new high-quality answer-focused article or page each week targeting one question-based keyword cluster. This is the fastest route to compound SEO and AEO growth.

---

## Deployment Notes

### Added backend-ready files

- server/config/seo.config.js
- server/index.js
- server/middleware/compression.js
- server/middleware/cacheHeaders.js
- server/seo/sitemap.js
- server/seo/robots.js

### Added frontend files

- src/pages/About.tsx
- src/components/sections/AEOFAQ.tsx
- src/components/ui/OptimizedImage.tsx
- src/lib/analytics.ts
- scripts/analyze-bundle.mjs

### Updated existing files

- src/components/SEO.tsx
- src/schemas/index.ts
- src/App.tsx
- src/components/sections/Hero.tsx
- src/components/sections/Navbar.tsx
- src/components/CookieConsent.tsx
- public/sitemap.xml
- public/robots.txt
- public/llms.txt
- index.html
- package.json
