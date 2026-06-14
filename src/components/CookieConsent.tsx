import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';

const CONSENT_KEY = 'revougc-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show banner after a short delay if consent hasn't been given
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    setVisible(false);
    // Optionally disable GA4 tracking
    if (typeof window !== 'undefined') {
      (window as any)[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[100] bg-background border border-border rounded-2xl shadow-2xl p-5"
        >
          {/* Close button */}
          <button
            onClick={decline}
            className="absolute top-3 right-3 p-1 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            aria-label="Close cookie banner"
          >
            <X size={16} />
          </button>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cookie size={20} className="text-primary" />
            </div>
            <div className="flex-1 pr-4">
              <h3 className="font-display text-sm font-bold text-foreground mb-1">
                We use cookies 🍪
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                We use cookies and similar technologies to improve your experience, analyze traffic, and personalize content. By clicking "Accept", you consent to our use of cookies.{' '}
                <Link to="/privacy-policy" className="text-primary hover:underline font-medium">
                  Learn more
                </Link>
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={accept}
                  className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm"
                >
                  Accept All
                </button>
                <button
                  onClick={decline}
                  className="border border-border text-foreground text-xs font-semibold px-4 py-2 rounded-full hover:bg-muted transition-colors"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
