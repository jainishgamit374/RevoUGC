import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

import { getTestimonials, subscribeToChanges, type Testimonial } from '@/data/adminStore';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    let mounted = true;
    getTestimonials().then((data) => {
      if (mounted) {
        setTestimonials(data);
        setLoading(false);
      }
    });

    // Subscribe to realtime changes so admin edits appear instantly
    const unsubscribe = subscribeToChanges(
      () => {}, // projects - not needed here
      (testData) => {
        if (mounted) setTestimonials(testData);
      },
      () => {}, // pricing - not needed here
    );

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const next = useCallback(() => setCurrent((c) => testimonials.length ? (c + 1) % testimonials.length : 0), [testimonials.length]);
  const prev = useCallback(() => setCurrent((c) => testimonials.length ? (c - 1 + testimonials.length) % testimonials.length : 0), [testimonials.length]);

  useEffect(() => {
    if (!isPaused && testimonials.length > 0) {
      intervalRef.current = setInterval(next, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPaused, next, testimonials.length]);

  if (loading || testimonials.length === 0) return null;

  return (
    <section className="section-padding bg-background" aria-label="Testimonials">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-0.5 bg-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Testimonials</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            What brands{' '}
            <span className="italic text-primary">say</span>
          </h2>
        </motion.div>

        <div
          className="relative max-w-3xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute -top-4 -left-4 text-primary/30">
            <Quote size={80} fill="currentColor" />
          </div>

          <div className="relative overflow-hidden min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <blockquote className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 relative z-10">
                  "{testimonials[current].quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <span className="text-primary font-bold text-sm">{testimonials[current].initials}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonials[current].name}</div>
                    <div className="text-sm text-muted-foreground">{testimonials[current].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 mt-10">
            <div className="flex gap-0">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="relative flex items-center justify-center w-6 h-6"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <span className={`block transition-all duration-300 rounded-full ${i === current ? 'w-8 h-2 bg-primary' : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2 ml-auto">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-border text-foreground hover:bg-accent transition-colors flex items-center justify-center" aria-label="Previous">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full border border-border text-foreground hover:bg-accent transition-colors flex items-center justify-center" aria-label="Next">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
