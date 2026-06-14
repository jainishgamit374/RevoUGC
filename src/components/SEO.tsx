/**
 * SEO Component — Reusable React SEO Head Manager
 * ================================================
 * Uses react-helmet-async to dynamically inject:
 * - Title tags, meta descriptions, canonical URLs
 * - Open Graph (Facebook/LinkedIn) meta tags
 * - Twitter Card meta tags
 * - JSON-LD structured data (Schema.org)
 *
 * Usage:
 *   <SEO
 *     title="UGC for Local Brands"
 *     description="Authentic UGC content..."
 *     canonical="/local-brands"
 *     ogImage="/og-local.jpg"
 *     schema={localBusinessSchema}
 *   />
 */

import { Helmet } from 'react-helmet-async';

type JsonLd = Record<string, unknown>;

const SITE_NAME = 'RevouGC';
const SITE_URL = 'https://www.revougc.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const TWITTER_HANDLE = '@RevouGC';
const DEFAULT_DESCRIPTION =
  'RevouGC - Premium UGC and creator marketing platform. Connect brands with UGC creators to drive growth, engagement, and revenue.';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
  schema?: JsonLd | JsonLd[];
  keywords?: string;
  noIndex?: boolean;
  locale?: string;
  author?: string;
}

function toAbsoluteUrl(urlOrPath?: string): string | undefined {
  if (!urlOrPath) return undefined;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const normalizedPath = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${SITE_URL}${normalizedPath}`;
}

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = `${SITE_NAME} preview image`,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  schema,
  keywords,
  noIndex = false,
  locale = 'en_IN',
  author = SITE_NAME,
}: SEOProps) {
  const formattedTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Premium UGC Agency`;
  const canonicalUrl = toAbsoluteUrl(canonical);
  const ogImageUrl = toAbsoluteUrl(ogImage) ?? DEFAULT_OG_IMAGE;
  const robotsContent = noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en" />
      <title>{formattedTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      <meta name="robots" content={robotsContent} />
      {keywords && <meta name="keywords" content={keywords} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={formattedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={locale} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:title" content={formattedTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      {canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}

      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(schema) ? schema : [schema])}
        </script>
      )}
    </Helmet>
  );
}

export { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, TWITTER_HANDLE, DEFAULT_DESCRIPTION };
