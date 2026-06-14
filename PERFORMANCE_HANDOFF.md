# MERN Performance Optimization Handoff

Date: 26 April 2026
Project: RevouGC (React + Express)

## Project Inputs You Must Fill

- Hosting platform: [FILL_VERCEL_AWS_DIGITALOCEAN_VPS]
- Current PageSpeed score (mobile/desktop): [FILL_SCORE]
- Main performance bottlenecks observed in Lighthouse: [FILL_ISSUES]
- MongoDB connection string: [FILL_MONGO_URI]
- API base URL: [FILL_API_BASE_URL]

## Task 2 (Highest Priority): Video Loading Performance

### 1) Lazy video only when visible

File: src/components/ui/LazyVideo.tsx

Key behavior:
- Uses IntersectionObserver to delay source loading
- Uses preload="none"
- Supports WebM first and MP4 fallback
- Keeps poster and dimensions to reduce CLS

### 2) Hero video with mobile fallback

File: src/components/ui/HeroVideo.tsx

Key behavior:
- Mobile and reduced-motion users see poster image only
- Desktop users get WebM + MP4 fallback
- preload="none" always

### 3) YouTube facade click-to-play

File: src/components/ui/YouTubeFacade.tsx

Key behavior:
- Loads only thumbnail at first paint
- Creates iframe only after click
- Avoids heavy YouTube JS during initial load

### 4) FFmpeg commands (copy-paste ready)

Convert MP4 to WebM (VP9):

```bash
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 0 -crf 32 -row-mt 1 -threads 8 -an output.webm
```

Compress MP4 with CRF 28:

```bash
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 28 -movflags +faststart -c:a aac -b:a 96k output-crf28.mp4
```

Resize and strip audio for background videos:

```bash
ffmpeg -i input.mp4 -vf "scale=1280:-2" -an -c:v libx264 -preset medium -crf 30 -movflags +faststart bg-1280-noaudio.mp4
```

Generate poster/thumbnail image from frame at 1 second:

```bash
ffmpeg -ss 00:00:01 -i input.mp4 -frames:v 1 -q:v 2 poster.jpg
```

Optional WebP poster:

```bash
ffmpeg -ss 00:00:01 -i input.mp4 -frames:v 1 -q:v 80 poster.webp
```

## Task 1: Image Optimization

### Optimized image component

File: src/components/ui/OptimizedImage.tsx

Key behavior:
- Converts JPG/PNG URL to WebP source automatically
- Keeps JPG/PNG fallback
- Lazy-loads with IntersectionObserver
- Supports width/height props to avoid CLS
- Includes blur-up placeholder via lowQualitySrc prop

### Express WebP negotiation middleware

File: server/middleware/serveModernImages.js

Key behavior:
- If browser accepts image/webp and matching .webp exists, serves WebP while preserving original URL in frontend code

## Task 3: React Performance

Implemented:
- `useIntersectionObserver` hook: src/hooks/useIntersectionObserver.ts
- `useDebounce` hook: src/hooks/useDebounce.ts
- Virtualized long list with `@tanstack/react-virtual`: src/components/admin/VideoAdminList.tsx
- Memoized heavy static UI:
  - `BtsVideo` in BehindTheScenes
  - `EmptyState` in Admin
- useMemo/useCallback optimization in BehindTheScenes and VideoAdminList
- Route-level code splitting for all pages in App router

## Task 4: Express Backend Performance

Implemented:
- Brotli/Gzip compression: server/middleware/compression.js
- Static cache headers: server/middleware/cacheHeaders.js
- API response cache with TTL and generic route middleware: server/middleware/cacheResponse.js
- API/auth rate limiting: server/middleware/rateLimit.js
- MongoDB connection config: server/config/database.js
- Product model with indexes: server/models/Product.js
- Pagination + select + lean query route: server/routes/products.js

## Task 5: Build and Bundle

Implemented in vite.config.ts:
- Manual chunk splitting by vendor and page
- Image optimization plugin setup
- Bundle analyzer setup (ANALYZE=true)
- Terser minification with production console removal

Scripts added:

```bash
npm run build:analyze
npm run analyze:bundle
```

Env checklist file:
- .env.production.example

## Task 6: Core Web Vitals

Implemented:
- LCP: resource hints and preload in index.html
- CLS: dimensions in OptimizedImage and LazyVideo/HeroVideo components
- INP: idle scheduling for non-critical startup (video manager) via src/lib/scheduler.ts
- Runtime CWV reporting in console: src/components/performance/WebVitalsReporter.tsx

## Task 7: Pre-launch Audit Script

Script file:
- scripts/prelaunch-audit.mjs

Checks:
- Missing alt attributes on img tags
- Missing poster attributes on video tags
- console.log usage in source files
- API calls without obvious try/catch or catch handling

Run:

```bash
npm run audit:prelaunch
```

## Before vs After (Expected Impact)

| Area | Before | After |
|---|---|---|
| Offscreen video network usage | Eager/metadata fetches | Deferred with IntersectionObserver + preload none |
| YouTube embed cost | iframe + JS at first paint | Thumbnail only until click |
| Admin list rendering cost | Full render of all video cards | Virtualized rows with react-virtual |
| API repeated requests | No shared TTL cache | Route-level cache middleware |
| Compression | Basic gzip pattern | Tuned compression + media skip + Brotli support |
| Bundle visibility | No artifact map | Analyzer report + manual chunks |

## Production Targets

- LCP: < 2.5s
- INP: < 200ms
- CLS: < 0.1

These targets require running Lighthouse on production build and iterating media sizes and JS budgets.
