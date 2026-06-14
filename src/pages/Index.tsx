import { lazy, Suspense } from 'react';
import { useLenis } from '@/hooks/useUtils';


import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import SEO from '@/components/SEO';
import { websiteSchema, organizationSchema } from '@/schemas';
import CustomCursor from '@/components/layout/CustomCursor';


// Lazy-load below-the-fold sections to reduce unused JS on initial load
const Stats = lazy(() => import('@/components/sections/Stats'));
const Services = lazy(() => import('@/components/sections/Services'));
const ProcessTimeline = lazy(() => import('@/components/sections/ProcessTimeline'));
const ComparisonTable = lazy(() => import('@/components/sections/ComparisonTable'));
const HighTicketSaaS = lazy(() => import('@/components/sections/HighTicketSaaS'));
const Testimonials = lazy(() => import('@/components/sections/Testimonials'));
const BehindTheScenes = lazy(() => import('@/components/sections/BehindTheScenes'));
const FAQ = lazy(() => import('@/components/sections/FAQ'));
const Contact = lazy(() => import('@/components/sections/Contact'));
const CreatorOnboarding = lazy(() => import('@/components/sections/CreatorOnboarding'));
const Footer = lazy(() => import('@/components/sections/Footer'));
const Marquee = lazy(() => import('@/components/ui/Marquee'));
const ScrambleText = lazy(() => import('@/components/ui/ScrambleText'));


const Index = () => {
  useLenis();



  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO 
        title="RevouGC — Premium UGC & Creator Marketing Agency"
        description="Connect your brand with authentic Indian UGC creators. Drive growth, engagement, and revenue with ad-style reels, product demos, and in-store iGC content."
        canonical="/"
        schema={[websiteSchema, organizationSchema]}
        keywords="UGC agency India, user generated content, creator marketing, UGC videos, brand growth, RevouGC"
      />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <Marquee speed={30} className="bg-primary/5 text-primary font-display font-medium uppercase tracking-widest text-sm">
            <span>UGC Agency India</span>
            <span>/</span>
            <span>Premium Creators</span>
            <span>/</span>
            <span>Growth Results</span>
            <span>/</span>
            <span>Authentic Stories</span>
            <span>/</span>
            <span>Drive Revenue</span>
          </Marquee>
        </Suspense>
        <Suspense fallback={<div className="min-h-[200px]" />}>
          <Stats />
          <BehindTheScenes />
          <Services />
          <ProcessTimeline variant="local" />
          <ComparisonTable />
          <HighTicketSaaS />
          <Testimonials />
          <FAQ />
          <CreatorOnboarding />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
