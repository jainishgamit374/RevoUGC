import { memo, useCallback, useEffect, useMemo, useRef, useState, type VideoHTMLAttributes } from 'react';
import { getVideos, subscribeToChanges, type Video } from '@/data/adminStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Play, Smartphone, Laptop, Headphones, Cpu, Monitor, Gamepad2, Watch, Wifi, Coffee, Scissors, ShoppingBag, Droplets, Users, BadgeCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const techNiches = [
  {
    title: 'Smartphones',
    icon: Smartphone,
    description: 'Unboxings, reviews & comparison reels for the latest smartphones.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    accent: 'text-blue-500',
    accentBg: 'bg-blue-500/10',
    tags: ['Unboxing', 'Reviews', 'Comparisons'],
  },
  {
    title: 'Laptops & PCs',
    icon: Laptop,
    description: 'Setup tours, performance reviews & productivity content.',
    gradient: 'from-violet-500/20 to-purple-500/20',
    accent: 'text-violet-500',
    accentBg: 'bg-violet-500/10',
    tags: ['Setup Tours', 'Performance', 'Productivity'],
  },
  {
    title: 'Audio & Earbuds',
    icon: Headphones,
    description: 'Sound quality tests, lifestyle integrations & daily driver picks.',
    gradient: 'from-rose-500/20 to-pink-500/20',
    accent: 'text-rose-500',
    accentBg: 'bg-rose-500/10',
    tags: ['Sound Tests', 'Lifestyle', 'Daily Drivers'],
  },
  {
    title: 'Gadgets & IoT',
    icon: Cpu,
    description: 'Smart home devices, wearables & cutting-edge tech accessories.',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accent: 'text-emerald-500',
    accentBg: 'bg-emerald-500/10',
    tags: ['Smart Home', 'Wearables', 'Accessories'],
  },
  {
    title: 'Monitors & Displays',
    icon: Monitor,
    description: 'Display tech reviews, color accuracy tests & workspace setups.',
    gradient: 'from-amber-500/20 to-orange-500/20',
    accent: 'text-amber-500',
    accentBg: 'bg-amber-500/10',
    tags: ['Display Tech', 'Workspaces', 'Color Accuracy'],
  },
  {
    title: 'Gaming Tech',
    icon: Gamepad2,
    description: 'Console reviews, gaming peripherals & immersive gameplay content.',
    gradient: 'from-red-500/20 to-rose-500/20',
    accent: 'text-red-500',
    accentBg: 'bg-red-500/10',
    tags: ['Consoles', 'Peripherals', 'Gameplay'],
  },
  {
    title: 'Smartwatches',
    icon: Watch,
    description: 'Fitness tracking, health features & smartwatch comparisons.',
    gradient: 'from-sky-500/20 to-blue-500/20',
    accent: 'text-sky-500',
    accentBg: 'bg-sky-500/10',
    tags: ['Fitness', 'Health', 'Comparisons'],
  },
  {
    title: 'Networking & Wi-Fi',
    icon: Wifi,
    description: 'Router reviews, mesh systems & connectivity solutions.',
    gradient: 'from-indigo-500/20 to-violet-500/20',
    accent: 'text-indigo-500',
    accentBg: 'bg-indigo-500/10',
    tags: ['Routers', 'Mesh', 'Speed Tests'],
  },
];

type GalleryType = string | null;

type GalleryVideo = { src: string; title: string; description: string };

type BtsGalleryItem = {
  label: string;
  gradient: string;
  galleryType: string;
  previewVideo?: string;
  badgeText: string;
};

type BtsVideoProps = VideoHTMLAttributes<HTMLVideoElement> & { src: string; fallbackPoster?: string };

const BtsVideo = memo(function BtsVideo({ src, preload = 'metadata', autoPlay, fallbackPoster, poster, ...props }: BtsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const posterSrc = poster ?? fallbackPoster;

  useEffect(() => {
    setIsReady(false);
    setHasError(false);
  }, [src]);

  useEffect(() => {
    if (!videoRef.current) return;
    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  const handleReady = () => {
    setIsReady(true);
    setHasError(false);

    const video = videoRef.current;
    if (!video || video.currentTime > 0) return;

    try {
      video.currentTime = Math.min(0.1, video.duration || 0.1);
    } catch {
      // Some browsers block seeking before enough video data is available.
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={shouldLoad && !hasError ? src : undefined}
        data-src={src}
        preload={shouldLoad ? preload : 'none'}
        autoPlay={shouldLoad && !!autoPlay}
        poster={hasError ? '/placeholder.svg' : posterSrc}
        onLoadedMetadata={handleReady}
        onLoadedData={handleReady}
        onCanPlay={handleReady}
        onError={() => {
          setHasError(true);
          setIsReady(false);
        }}
        {...props}
      />
      {shouldLoad && !isReady && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 animate-pulse" />
      )}
    </>
  );
});

export default function BehindTheScenes() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeGallery, setActiveGallery] = useState<GalleryType>(null);
  const [hoveredNiche, setHoveredNiche] = useState<number | null>(null);
  const [canAutoPlay, setCanAutoPlay] = useState(false);
  
  const [dbVideos, setDbVideos] = useState<Video[]>([]);
  useEffect(() => {
    let mounted = true;
    getVideos().then(data => {
      if (mounted) setDbVideos(data);
    });
    const unsubscribe = subscribeToChanges(
      () => {},
      () => {},
      () => {},
      (videos) => { if (mounted) setDbVideos(videos); }
    );
    return () => { mounted = false; unsubscribe(); };
  }, []);

  const videosBySection = useMemo(() => {
    return dbVideos.reduce((acc, video) => {
      const section = video.section || 'unknown';
      if (!acc[section]) acc[section] = [];
      acc[section].push(video);
      return acc;
    }, {} as Record<string, Video[]>);
  }, [dbVideos]);

  const getDynamic = useCallback(
    (section: string): GalleryVideo[] => {
      const videos = videosBySection[section] || [];
      return videos.map((video) => ({
        src: video.video_url,
        title: video.title,
        description: video.description || '',
      }));
    },
    [videosBySection],
  );

  const dynamicCafeVideos = useMemo(() => getDynamic('bts_cafe'), [getDynamic]);
  const dynamicSalonVideos = useMemo(() => getDynamic('bts_salon'), [getDynamic]);
  const dynamicShopVisitVideos = useMemo(() => getDynamic('bts_shop'), [getDynamic]);
  const dynamicSkinCareVideos = useMemo(() => getDynamic('bts_skin'), [getDynamic]);
  const dynamicUgcVideos = useMemo(() => getDynamic('bts_ugc'), [getDynamic]);
  const dynamicProductReviewVideos = useMemo(() => getDynamic('bts_product'), [getDynamic]);
  const dynamicUgcCreatorVideos = useMemo(() => getDynamic('bts_creator'), [getDynamic]);

  const customNiches = useMemo(() => {
    const genericBtsVideos = dbVideos.filter((video) => video.section === 'bts_custom' || video.section === 'bts');
    const groupedVideos = genericBtsVideos.reduce((acc, video) => {
      const category = video.category || 'General';
      if (!acc[category]) acc[category] = [];
      acc[category].push(video);
      return acc;
    }, {} as Record<string, Video[]>);

    return Object.entries(groupedVideos).map(([category, videos]) => ({
      label: category,
      gradient: 'from-primary/20 to-secondary/20',
      galleryType: category,
      previewVideo: videos[0]?.video_url || '/placeholder.svg',
      badgeText: `${category} ↗`,
      videos,
    }));
  }, [dbVideos]);

  const dynamicBtsItems = useMemo<BtsGalleryItem[]>(() => {
    return [
      { label: 'UGC Content', gradient: 'from-accent/30 to-primary/10', galleryType: 'ugc' as const, previewVideo: dynamicUgcVideos[0]?.src || '/placeholder.svg', badgeText: 'UGC Reels ↗' },
      { label: 'Café Shoot', gradient: 'from-primary/20 to-accent/10', galleryType: 'cafe' as const, previewVideo: dynamicCafeVideos[0]?.src || '/placeholder.svg', badgeText: 'Café Reels ↗' },
      { label: 'Skin Care', gradient: 'from-secondary/20 to-primary/10', galleryType: 'skincare' as const, previewVideo: dynamicSkinCareVideos[0]?.src || '/placeholder.svg', badgeText: 'Skin Care ↗' },
      { label: 'Salon Visit', gradient: 'from-accent/20 to-secondary/10', galleryType: 'salon' as const, previewVideo: dynamicSalonVideos[0]?.src || '/placeholder.svg', badgeText: 'Salon Reels ↗' },
      { label: 'Shop Visit', gradient: 'from-primary/30 to-secondary/5', galleryType: 'shopvisit' as const, previewVideo: dynamicShopVisitVideos[0]?.src || '/placeholder.svg', badgeText: 'Shop Reels ↗' },
      { label: 'Product Review', gradient: 'from-primary/10 to-secondary/20', galleryType: 'productreview' as const, previewVideo: dynamicProductReviewVideos[0]?.src || '/placeholder.svg', badgeText: 'Reviews ↗' },
      { label: 'UGC Creator', gradient: 'from-accent/5 to-primary/30', galleryType: 'ugccreator' as const, previewVideo: dynamicUgcCreatorVideos[0]?.src || '/placeholder.svg', badgeText: 'Creators ↗' },
      ...customNiches,
    ].filter((item) => item.previewVideo && item.previewVideo !== '/placeholder.svg');
  }, [
    customNiches,
    dynamicCafeVideos,
    dynamicProductReviewVideos,
    dynamicSalonVideos,
    dynamicShopVisitVideos,
    dynamicSkinCareVideos,
    dynamicUgcCreatorVideos,
    dynamicUgcVideos,
  ]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let ctx: gsap.Context;
    const rafId = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.bts-card').forEach((card, i) => {
          gsap.from(card, {
            y: 60, opacity: 0, scale: 0.92, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 78%', once: true },
          });
        });
      }, gridRef);
    });
    return () => { cancelAnimationFrame(rafId); ctx?.revert(); };
  }, []);

  useEffect(() => {
    const connection = (navigator as { connection?: { saveData?: boolean } }).connection;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanAutoPlay(!connection?.saveData && !reduceMotion);
  }, []);

  // Prevent background scroll when gallery is open
  useEffect(() => {
    if (!activeGallery) return;
    // No need to stop Lenis — we use data-lenis-prevent on the modal instead.
    // Just hide overflow on html/body to prevent background scrolling.
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      window.scrollTo(0, scrollY);
    };
  }, [activeGallery]);

  const isClickable = (item: BtsGalleryItem) => !!item.galleryType;

  return (
    <>
      <section className="section-padding bg-light" aria-label="Behind the scenes">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 bg-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Behind The Scenes</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Real work,{' '}
              <span className="text-gradient italic">real creators</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              A look at our shoots, creators, and on-location work that builds trust and delivers results.
            </p>
          </motion.div>

          <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {dynamicBtsItems.slice(0, 8).map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`bts-card relative aspect-[9/16] rounded-3xl bg-gradient-to-br ${item.gradient} border border-border overflow-hidden group shadow-sm hover:shadow-xl ${isClickable(item) ? 'cursor-pointer ring-0 hover:ring-2 hover:ring-primary/40 transition-all duration-300' : 'cursor-default'}`}
                onClick={isClickable(item) ? () => setActiveGallery(item.galleryType!) : undefined}
              >
                {/* Video background for clickable cards */}
                {item.previewVideo && (
                  <>
                    <BtsVideo
                      src={item.previewVideo}
                      className="absolute inset-0 w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg group-hover:bg-white/30 transition-colors duration-300"
                      >
                        <Play size={22} className="text-white ml-1" fill="white" />
                      </motion.div>
                    </div>
                    {/* Badge */}
                    {item.badgeText && (
                      <div className="absolute top-4 right-4 z-20 pointer-events-none">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-primary/80 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-md">
                          {item.badgeText}
                        </span>
                      </div>
                    )}
                  </>
                )}

                {/* Subtle sweep */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Camera icon for non-video cards */}
                {!item.previewVideo && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera size={32} className="text-foreground/20 group-hover:text-primary/40 transition-colors duration-300" />
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col justify-end overflow-hidden pointer-events-none">
                  <span className="text-lg font-display font-semibold text-white bg-black/60 backdrop-blur-md self-start px-4 py-2 rounded-xl border border-white/20 shadow-lg translate-y-0 opacity-100 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ Gallery Modals ══════════ */}
      <AnimatePresence>
        {activeGallery && (
          <>
            {/* Backdrop */}
            <motion.div
              key="gallery-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveGallery(null)}
              className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-lg"
            />

            {/* Gallery Panel */}
            <motion.div
              key="gallery-panel"
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.96 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-0 md:inset-6 lg:inset-10 z-[80] bg-background rounded-none md:rounded-3xl shadow-2xl flex flex-col overflow-hidden border-0 md:border border-border"
              data-lenis-prevent
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-border flex-shrink-0 bg-background/80 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    {activeGallery === 'tech' && <Cpu size={20} className="text-primary" />}
                    {activeGallery === 'cafe' && <Coffee size={20} className="text-primary" />}
                    {activeGallery === 'salon' && <Scissors size={20} className="text-primary" />}
                    {activeGallery === 'shopvisit' && <ShoppingBag size={20} className="text-primary" />}
                    {activeGallery === 'skincare' && <Droplets size={20} className="text-primary" />}
                    {activeGallery === 'ugc' && <Play size={20} className="text-primary" />}
                    {activeGallery === 'productreview' && <BadgeCheck size={20} className="text-primary" />}
                    {activeGallery === 'ugccreator' && <Users size={20} className="text-primary" />}
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
                      {activeGallery === 'tech' && 'Tech Niches'}
                      {activeGallery === 'cafe' && 'Café Shoot Reels'}
                      {activeGallery === 'salon' && 'Salon Visit Reels'}
                      {activeGallery === 'shopvisit' && 'Shop Visit Reels'}
                      {activeGallery === 'skincare' && 'Skin Care Reels'}
                      {activeGallery === 'ugc' && 'UGC Content Creation'}
                      {activeGallery === 'productreview' && 'Product Review Reels'}
                      {activeGallery === 'ugccreator' && 'UGC Creator Reels'}
                      {!['tech', 'cafe', 'salon', 'shopvisit', 'skincare', 'ugc', 'productreview', 'ugccreator'].includes(activeGallery as string) && activeGallery && `${activeGallery}`}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {activeGallery === 'tech' && 'Explore all tech content categories we create'}
                      {activeGallery === 'cafe' && 'Behind-the-scenes café & restaurant visit content'}
                      {activeGallery === 'salon' && 'Beautiful salon & beauty content that drives bookings'}
                      {activeGallery === 'shopvisit' && 'In-store visits, festive shops & local business content'}
                      {activeGallery === 'skincare' && 'Authentic skincare UGC that drives trust & conversions'}
                      {activeGallery === 'ugc' && 'Authentic UGC that drives trust & conversions'}
                      {activeGallery === 'productreview' && 'Creator-led product reviews built for conversion'}
                      {activeGallery === 'ugccreator' && 'Creator-first content that feels native and real'}
                      {!['tech', 'cafe', 'salon', 'shopvisit', 'skincare', 'ugc', 'productreview', 'ugccreator'].includes(activeGallery as string) && activeGallery && `Custom category for ${activeGallery} niche UGC content`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveGallery(null)}
                  className="p-2.5 rounded-xl hover:bg-muted transition-colors border border-border"
                  aria-label="Close gallery"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div id="gallery-scroll-body" className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8" style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }} data-lenis-prevent>

                {/* ── TECH GALLERY CONTENT ── */}
                {activeGallery === 'tech' && (
                  <>
                    {/* Featured Video */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mb-8"
                    >
                      <div className="relative rounded-2xl overflow-hidden aspect-[9/16] max-w-xs mx-auto border border-border shadow-xl max-h-[60vh]">
                        <BtsVideo
                          src="/IMG_7499.MOV"
                          className="w-full h-full object-cover"
                          controls
                          autoPlay
                          muted
                          playsInline
                        />
                        <div className="absolute top-4 left-4 right-4">
                          <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                            🎬 Reel Setup — Behind The Scenes
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Section Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        All Tech <span className="text-primary italic">Categories</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        We create authentic UGC content across every tech vertical — from smartphones to smart homes.
                      </p>
                    </motion.div>

                    {/* Tech Niche Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                      {techNiches.map((niche, i) => (
                        <motion.div
                          key={niche.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                          onMouseEnter={() => setHoveredNiche(i)}
                          onMouseLeave={() => setHoveredNiche(null)}
                          className={`relative p-5 md:p-6 rounded-2xl border bg-gradient-to-br ${niche.gradient} transition-all duration-500 cursor-default group overflow-hidden ${
                            hoveredNiche === i
                              ? 'border-primary/40 shadow-xl shadow-primary/5 scale-[1.02]'
                              : 'border-border shadow-sm hover:shadow-md'
                          }`}
                        >
                          {/* Glow */}
                          <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity duration-500 ${
                            hoveredNiche === i ? 'opacity-40' : 'opacity-0'
                          } bg-primary/20`} />

                          <div className="relative z-10">
                            <div className={`w-11 h-11 rounded-xl ${niche.accentBg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                              <niche.icon size={20} className={niche.accent} />
                            </div>
                            <h5 className="font-display text-base font-bold text-foreground mb-1.5">
                              {niche.title}
                            </h5>
                            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                              {niche.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {niche.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[10px] font-semibold uppercase tracking-wider text-foreground/60 bg-foreground/5 px-2 py-0.5 rounded-full border border-foreground/10"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── CAFÉ GALLERY CONTENT ── */}
                {activeGallery === 'cafe' && (
                  <>
                    {/* Section Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Café & Restaurant <span className="text-primary italic">Reels</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        Authentic café visit content that showcases ambience, food, and the real vibe of every place.
                      </p>
                    </motion.div>

                    {/* Café Videos Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                      {dynamicCafeVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            {/* Title badge */}
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                ☕ {vid.title}
                              </span>
                            </div>
                          </div>
                          {/* Caption */}
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── SALON GALLERY CONTENT ── */}
                {activeGallery === 'salon' && (
                  <>
                    {/* Section Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Salon & Beauty <span className="text-primary italic">Reels</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        Stunning salon content that showcases treatments, transformations, and beauty expertise.
                      </p>
                    </motion.div>

                    {/* Salon Videos Grid */}
                    <div className="grid grid-cols-1 gap-6 max-w-xs mx-auto">
                      {dynamicSalonVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            {/* Title badge */}
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                ✂️ {vid.title}
                              </span>
                            </div>
                          </div>
                          {/* Caption */}
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── SHOP VISIT GALLERY CONTENT ── */}
                {activeGallery === 'shopvisit' && (
                  <>
                    {/* Section Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Shop & Store <span className="text-primary italic">Visits</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        Walk-in content that captures the real energy of retail stores, festive shops, and local businesses.
                      </p>
                    </motion.div>

                    {/* Shop Visit Videos Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                      {dynamicShopVisitVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            {/* Title badge */}
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                🛍️ {vid.title}
                              </span>
                            </div>
                          </div>
                          {/* Caption */}
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── SKIN CARE GALLERY CONTENT ── */}
                {activeGallery === 'skincare' && (
                  <>
                    {/* Section Title */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Skin Care <span className="text-primary italic">UGC</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        Real creators showcasing skincare routines, product reviews, and glow-up transformations.
                      </p>
                    </motion.div>

                    {/* Skin Care Videos Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
                      {dynamicSkinCareVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                💧 {vid.title}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}
                {/* ── UGC GALLERY CONTENT ── */}
                {activeGallery === 'ugc' && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Premium UGC <span className="text-primary italic">Creation</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        We create high-converting UGC content that resonates with your audience and builds genuine trust.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                      {dynamicUgcVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                🎬 {vid.title}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── PRODUCT REVIEW GALLERY CONTENT ── */}
                {activeGallery === 'productreview' && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Product <span className="text-primary italic">Reviews</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        Clear, creator-led reviews that highlight benefits and build buyer confidence.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                      {dynamicProductReviewVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                {vid.title}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── UGC CREATOR GALLERY CONTENT ── */}
                {activeGallery === 'ugccreator' && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        UGC <span className="text-primary italic">Creators</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        On-camera creator content that feels native, real, and high-converting.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                      {dynamicUgcCreatorVideos.map((vid, i) => (
                        <motion.div
                          key={vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border shadow-xl bg-black">
                            <BtsVideo
                              src={vid.src}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none">
                              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
                                {vid.title}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 px-1">
                            <h5 className="text-sm font-bold text-foreground">{vid.title}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{vid.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* ── CUSTOM GALLERY CONTENT ── */}
                {!['tech', 'cafe', 'salon', 'shopvisit', 'skincare', 'ugc', 'productreview', 'ugccreator'].includes(activeGallery as string) && activeGallery && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-center mb-8"
                    >
                      <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {activeGallery} <span className="text-primary italic">Reels</span>
                      </h4>
                      <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                        A curated collection of videos for the {activeGallery} niche.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                      {customNiches.find(c => c.galleryType === activeGallery)?.videos.map((vid, i) => (
                        <motion.div
                          key={vid.id || vid.title}
                          initial={{ opacity: 0, y: 30, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                          className="flex flex-col"
                        >
                          <div className="relative rounded-2xl overflow-hidden aspect-[9/16] border border-border overflow-hidden bg-black shadow-xl">
                            <BtsVideo
                              src={vid.video_url}
                              className="w-full h-full object-cover"
                              controls
                              muted
                              playsInline
                              preload="metadata"
                            />
                            {vid.platform && (
                              <div className="absolute top-4 right-4 z-20 pointer-events-none">
                                <span className="bg-white/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                                  {vid.platform}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="mt-4 px-1">
                            {vid.goal && <span className="text-[10px] font-bold tracking-wider text-primary uppercase mb-1.5 block">Goal: {vid.goal}</span>}
                            <h5 className="text-sm font-bold text-foreground leading-tight">{vid.title}</h5>
                            {vid.description && <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{vid.description}</p>}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* Bottom CTA (shared) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-10 text-center"
                >
                  <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/5 border border-primary/20">
                    <Camera size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Want UGC content in any of these niches?{' '}
                      <a href="#contact" onClick={() => setActiveGallery(null)} className="text-primary font-bold hover:underline">
                        Let's talk →
                      </a>
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
