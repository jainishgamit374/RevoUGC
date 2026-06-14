import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import SEO from '@/components/SEO';
import AEOFAQ from '@/components/sections/AEOFAQ';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { createBreadcrumbSchema, createNicheSchemaPack } from '@/schemas';

const aboutHeadings = [
  'What is UGC marketing and why does it work in India?',
  'How can local businesses use creator content to increase footfall?',
  'What kind of UGC videos convert best for D2C brands?',
  'How much should a brand invest in monthly UGC production?',
  'How quickly can brands launch paid ads with UGC assets?',
  'What is the difference between influencer marketing and UGC?',
  'How can SaaS companies use creator-led videos for demos?',
  'How does RevouGC maintain quality across creators?',
  'Can UGC content improve both CTR and conversion rate?',
  'What KPIs should brands track after publishing UGC campaigns?',
];

const nicheSchemaPack = createNicheSchemaPack({
  businessName: 'RevouGC',
  niche: 'UGC Marketing Agency',
  city: 'Ahmedabad',
  countryCode: 'IN',
  businessPhone: '+91-XXXXXXXXXX',
  businessEmail: 'info@revougc.tech',
  serviceName: 'UGC content production for local and D2C brands',
  serviceDescription:
    'RevouGC helps local and digital-first brands produce creator-led UGC videos for social ads, product pages, and performance marketing campaigns.',
  primaryKeyword: 'ugc agency india',
  faqItems: [
    {
      question: 'What is UGC?',
      answer: 'UGC is user generated content that looks authentic and trustworthy in social feeds and ad placements.',
    },
    {
      question: 'Who is this for?',
      answer: 'UGC works for local stores, ecommerce brands, apps, and SaaS companies that need high-converting creative assets.',
    },
    {
      question: 'How quickly do you deliver?',
      answer: 'Most projects are delivered in 7 to 14 days based on scope and creator availability.',
    },
    {
      question: 'Do you provide usage rights?',
      answer: 'Yes, client usage rights are included as per plan terms.',
    },
    {
      question: 'Can I use UGC for paid ads?',
      answer: 'Yes, RevouGC creatives are designed for Meta, YouTube, and other paid performance channels.',
    },
  ],
});

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title="About RevouGC | UGC Marketing Experts"
        description="RevouGC is an India-based UGC and creator marketing agency helping local and D2C brands increase trust, CTR, and conversions with performance-focused content."
        canonical="/about"
        keywords="ugc agency india, creator marketing agency, ugc for d2c brands, ugc for local businesses"
        schema={[
          ...nicheSchemaPack.allSchemas,
          createBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about' },
          ]),
        ]}
      />

      <Navbar />

      <main>
        <section className="section-padding bg-light">
          <div className="container-custom grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-widest">About RevouGC</p>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6">
                Entity-first UGC growth partner for modern brands
              </h1>
              <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                RevouGC is a UGC and creator marketing agency in India serving local businesses and online brands.
                We specialize in conversion-led content for social campaigns, ecommerce product pages, and full-funnel paid ads.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our core entities include UGC production, iGC store visits, performance creatives, D2C video strategy,
                and creator campaign operations. This clear entity map helps search engines and AI assistants understand
                what we do and who we serve.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border shadow-sm bg-white p-3">
              <OptimizedImage
                src="/logo1.png"
                alt="RevouGC creator marketing agency"
                className="w-full h-[360px] object-contain bg-muted/40 rounded-2xl"
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom max-w-4xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              Question-led content targets for AI answer engines
            </h2>
            <div className="space-y-5">
              {aboutHeadings.map((heading) => (
                <article key={heading} className="rounded-2xl border border-border p-6">
                  <h3 className="text-2xl font-semibold text-foreground">{heading}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AEOFAQ />
      </main>

      <Footer />
    </div>
  );
}
