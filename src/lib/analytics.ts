const GA_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || 'G-XXXXXXXXXX';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function pageView(path: string, title?: string) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title,
  });
}

export function isAnalyticsEnabled() {
  return GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX';
}

export { GA_MEASUREMENT_ID };
