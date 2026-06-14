import { useEffect } from 'react';
import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals';

function reportMetric(name: string, value: number, rating: string) {
  const rounded = Math.round(value * 100) / 100;
  console.log(`[WebVitals] ${name}: ${rounded} (${rating})`);
}

/**
 * Reports Core Web Vitals in production so regressions are visible quickly.
 */
export default function WebVitalsReporter() {
  useEffect(() => {
    if (!import.meta.env.PROD) return;

    onCLS((metric) => reportMetric('CLS', metric.value, metric.rating));
    onINP((metric) => reportMetric('INP', metric.value, metric.rating));
    onLCP((metric) => reportMetric('LCP', metric.value, metric.rating));
    onFCP((metric) => reportMetric('FCP', metric.value, metric.rating));
    onTTFB((metric) => reportMetric('TTFB', metric.value, metric.rating));
  }, []);

  return null;
}
