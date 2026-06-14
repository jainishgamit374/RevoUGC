# AGENTS.MD — Zyarae Store: Complete Replication Blueprint

> **Source**: https://www.zyarae.store/  
> **Purpose**: Full instruction set for AI agents to recreate this website with every animation, interaction, layout, and performance optimization.

---

## 1. PROJECT OVERVIEW

Zyarae is a **high-fashion, dark-aesthetic T-shirt store** built on Next.js (App Router). The brand voice is cyber-minimalist: code terminology meets streetwear. Think: "transmission, shell, system, unit, subroutine."

### Stack (Inferred from Structure)
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS + Custom CSS variables
- **Animations**: GSAP (GreenSock) + Framer Motion
- **Scroll**: Lenis (smooth scroll library)
- **Font**: Monospace/terminal typeface (likely `Space Grotesk` + `IBM Plex Mono`)
- **State**: Zustand (cart state)
- **Images**: Next.js `<Image>` with priority loading

---

## 2. DESIGN SYSTEM

### 2.1 Color Palette
```css
:root {
  --color-bg:         #0a0a0a;      /* Near-black background */
  --color-surface:    #111111;      /* Card surfaces */
  --color-border:     #1f1f1f;      /* Subtle borders */
  --color-text:       #e8e8e8;      /* Primary text */
  --color-muted:      #555555;      /* Secondary/muted text */
  --color-accent:     #c8ff00;      /* Neon lime accent (used sparingly) */
  --color-white:      #ffffff;
  --color-overlay:    rgba(0,0,0,0.6);
}
```

### 2.2 Typography
```css
/* Heading font — large editorial display */
--font-display: 'Space Grotesk', sans-serif;

/* Body / code labels */
--font-mono: 'IBM Plex Mono', monospace;

/* Scale */
--text-hero:    clamp(5rem, 12vw, 14rem);   /* Full-bleed hero titles */
--text-section: clamp(3rem, 6vw, 7rem);
--text-heading: clamp(1.5rem, 3vw, 2.5rem);
--text-body:    1rem;
--text-label:   0.75rem;
--text-micro:   0.65rem;

/* Letter spacing for labels */
--ls-wide: 0.2em;
--ls-widest: 0.4em;
```

### 2.3 Spacing & Layout
```css
--container-max: 1440px;
--gutter: clamp(1.5rem, 4vw, 5rem);
--section-gap: clamp(6rem, 12vw, 14rem);
--grid-cols: 12;
```

### 2.4 Border Radius
```css
--radius-sm:  4px;
--radius-md:  8px;
--radius-lg:  16px;
--radius-pill: 999px;
```

---

## 3. SITE ARCHITECTURE — ALL PAGES

```
/               → Home (Index)
/wardrobe       → Product Grid (Shop)
/genesis        → About / Brand Story
/lookbook       → Visual lookbook grid
/touchpoint     → Contact page
/unit           → Single Product page (Shell A)
/product        → Product detail pages (01–04)
```

---

## 4. NAVIGATION

### 4.1 Structure
```
Left Side Panel (Desktop) / Hamburger Drawer (Mobile):
  ROOT:
    Index        → /
    Wardrobe     → /wardrobe
    Genesis      → /genesis

  SUBROUTINE:
    Lookbook     → /lookbook
    Touchpoint   → /touchpoint
    Shell (A)    → /unit

  FIELD TESTS:
    01. Unbody   → /product
    02. Persona Null → /product
    03. Second Host → /product
    04. Shellcode → /product

  SOCIALS:
    Twitter / X
    Instagram
    YouTube
```

### 4.2 Navigation Behavior
- **Desktop**: Left-side vertical navigation panel, always visible, ~260px wide
- **Mobile**: Hamburger icon → full-screen overlay drawer slides in from left
- **Active state**: Current page link highlighted with neon accent underline or color shift
- **Hover**: Letters animate individually (stagger each char 20ms delay)
- **Label style**: All-caps, monospace, letter-spacing 0.3em, small font size

### 4.3 Top Bar / Header
- Logo: `#### Zyarae` — displayed in nav panel header
- BAG counter: top-right corner, shows item count as a superscript badge
- Cart slides in from the right as a drawer

---

## 5. HOME PAGE — SECTION-BY-SECTION

### 5.1 Hero Section
**Layout**: Full-viewport height, split into text left + image right

**Text Block**:
```
# Zyarae            ← Giant display text, ~120px, no line-height
# Style limit       ← Second line, same size
  for new look
```

**Metadata strip** (small, monospace):
```
Zyarae Store   |   Tees v.24   |   Tshirts designed for daily comfort
```

**Image**: `/home/hero.png` — product shot, right-aligned, takes 55% width

**Animation**:
1. On page load: hero text lines slide up from `translateY(120%)` → `translateY(0)` with `opacity 0→1`, staggered 0.15s per line, easing: `cubic-bezier(0.16, 1, 0.3, 1)`
2. Hero image: fade in + subtle scale `1.05→1.0`, duration 1.2s, delay 0.3s
3. Metadata strip: fade in from bottom, delay 0.6s

---

### 5.2 Marquee / Ticker Section
**Content**: Repeating text ticker scrolling right-to-left  
`/ Zyarae Mode /   Trend Items   Chosen Tshirts   First Look   [See Store] /`

**Implementation**:
```css
/* Infinite marquee */
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 20s linear infinite;
}

@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* Pause on hover */
.marquee-track:hover { animation-play-state: paused; }
```

**Style**: Bordered top and bottom, 1px solid `var(--color-border)`, padding 1.5rem 0

---

### 5.3 Split Heading Section
```
# Zyarae cool in every place       ← left-aligned
# Stylish looks define the vibe    ← right-aligned (text-align: right)
[ Style Shift ]                    ← small bracketed label, centered
```

**Animation**: Text reveals on scroll using `IntersectionObserver`. Each heading line masks with `overflow: hidden` + `translateY(100%)→0` when 20% in view.

---

### 5.4 About / Brand Block
**Layout**: Two columns — left text, right image with metadata card overlay

**Left text**:
```
#### Perfect comfort across seasons
[Marquee banner image strip]
##### Zyarae
### Crafted comfort, styled vibrance.
[Body paragraph × 2]
```

**Right side metadata card** (overlaid on image):
```
Store name: Zyarae
Tshirt ID:  Zyarae_001
Status:     Stylish
```
Styled like a terminal readout — monospace, small, dark semi-transparent card with border.

---

### 5.5 Peel Reveal Section ⭐ KEY ANIMATION
This is the signature scroll animation of the site.

**Concept**: A stack of images where as the user scrolls, each image "peels away" like layers — revealing the next image underneath.

**Implementation with GSAP ScrollTrigger**:
```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// 7 images stacked absolutely, z-index: 7 on top
const images = gsap.utils.toArray('.peel-image');

images.forEach((img, i) => {
  if (i === images.length - 1) return; // last image stays

  gsap.to(img, {
    clipPath: 'inset(0 0 100% 0)',   // peel upward
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: '.peel-section',
      start: `top+=${i * 100}vh top`,
      end:   `top+=${(i + 1) * 100}vh top`,
      scrub: true,
      pin: true,
    }
  });
});
```

**Images used**: `/peel-reveal/peel-reveal-img.jpg` (same image repeated 7× to suggest layering / depth)

**Container**: `position: sticky; top: 0; height: 100vh;` with a tall scroll container (~700vh)

---

### 5.6 Full-width Headings (Cycling Text)
```
# The tshirt shows no limits
# Style
# Vibe
```
Each line is full-viewport-width text, overflowing slightly, rendered at ~14vw font size. Lines alternate alignment (left / right / center).

**Animation**: Horizontal slide-in — left lines slide from `translateX(-5%)`, right lines from `translateX(5%)` → `0` on scroll.

---

### 5.7 CTA Section (3-Image Grid)
**Layout**:
- Row 1: Full-width image `/cta/cta_img_01.jpg` with text overlay: *"Built to stand outside normal, these shirts prioritize comfort, and fashion."*
- Row 2: Two equal columns — `/cta/cta_img_02.jpg` + `/cta/cta_img_03.jpg`
- CTA button: `[ Visit Store ]` — outlined, pill shape, hover fills with accent color

**Hover animation on images**:
```css
.cta-image {
  overflow: hidden;
}
.cta-image img {
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.cta-image:hover img {
  transform: scale(1.05);
}
```

---

### 5.8 Newsletter / Contact Footer Section
**Background**: Parallax image `/contact-form/contact-parallax.png`

**Parallax**:
```javascript
gsap.to('.contact-parallax-img', {
  yPercent: -20,
  ease: 'none',
  scrollTrigger: {
    trigger: '.contact-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});
```

**Content**:
```
# Zyarae          ← Big heading
#### Transmit updates, not noise.
[body copy]
[Email input field] [Submit]
```

**Email input style**: Borderless bottom-only underline, monospace font, dark bg

---

### 5.9 Footer
**Layout**: 3 columns

| Column 1 (Root) | Column 2 (Connect Feed) | Column 3 (Open Line) |
|---|---|---|
| Nav links | Instagram, YouTube | Address (fictional sci-fi) |

**Footer tagline**: `©2025 All modules reserved. Built by @themaddeveloper_`

---

## 6. WARDROBE PAGE (Product Grid)

### 6.1 Header
```
# Wardrobe Circulation    ← H1, large display
```

### 6.2 Filter Bar
```
[ All ]  [ Sheerform ]  [ Functionary ]  [ Deform ]
```
- Pill-shaped filter buttons
- Active filter: filled with white text on dark, inactive: outlined
- **Filter animation**: On click, products not matching category fade out (`opacity: 0, scale: 0.95`) and remaining ones reflow with a stagger fade-in

### 6.3 Product Grid
- CSS Grid: `repeat(3, 1fr)` desktop, `repeat(2, 1fr)` tablet, `1fr` mobile
- Gap: 1.5rem
- 30 products total

### 6.4 Product Card
```html
<article class="product-card">
  <a href="/unit">
    <div class="product-image-wrapper">
      <img src="/products/product_N.png" alt="Product Name" />
    </div>
  </a>
  <div class="product-info">
    <h3>Classic Black Tee</h3>
    <span class="price">$180</span>
    <button>Add to Cart</button>
  </div>
</article>
```

**Card hover animation**:
```css
.product-card:hover .product-image-wrapper img {
  transform: scale(1.04) translateY(-4px);
  transition: 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Add to Cart button slides up from bottom on hover */
.product-card .add-btn {
  transform: translateY(100%);
  opacity: 0;
  transition: 0.3s ease;
}
.product-card:hover .add-btn {
  transform: translateY(0);
  opacity: 1;
}
```

---

## 7. PRODUCT PAGE (/unit)

### 7.1 Layout
**Left Panel** (~55% width): Image gallery  
**Right Panel** (~45% width): Product details + actions

### 7.2 Image Gallery
- **Main image**: Large, takes full left panel, swappable on thumbnail click
- **Thumbnails**: 5 small images below main (`product_minimap_01–05.jpg`)
- **Transition**: Cross-fade `opacity 0.3s ease`
- **Minimap thumbnails**: Small, rounded, active state gets white border

### 7.3 Product Info Panel
```
### Veil Unit
### €175

Chroma: [color swatch selector]
Form Size: [ S ] [ M ] [ L ] [ XL ]

[ Add To Bag ]   [ Save Item ]

#### Specifications
[Description text]

[Product image pair]

#### Shipping Terms
[Shipping/returns text]

### Parallel Forms   ← Related products carousel
```

### 7.4 Size Selector Behavior
```css
.size-btn {
  border: 1px solid var(--color-border);
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.size-btn.active,
.size-btn:hover {
  background: var(--color-white);
  color: var(--color-bg);
}
```

### 7.5 Add to Bag Button
- Full-width, dark fill
- On click: brief scale pulse `scale(0.97)→scale(1)`, then bag counter increments with a bounce animation

---

## 8. GENESIS PAGE (About)

### 8.1 Spotlight Image Grid
**Layout**: 3-column Masonry-style staggered grid of editorial images  
Images: `spotlight_img_01` through `spotlight_img_09` (repeating for fill)

**Scroll animation**: Each image fades in with slight `translateY(30px)→0` as it enters viewport, staggered by column (col 1: no delay, col 2: 0.1s, col 3: 0.2s)

### 8.2 Hero Image
`/genesis/hero.jpg` — full-width, hero placement, with overlaid text

### 8.3 Text Blocks
Fragmented poetic copy displayed in staggered layout:
```
Signal over surplus,
Fragments of identity,
Minimal by necessity.

We design future forms,
Built for the now.

# The Genesis behind what you wear

[ SYS/ZYARAE/0001 ]   ← system ID label, monospace
```

**Text reveal animation**: Each line reveals with a clip-path wipe `inset(0 100% 0 0) → inset(0 0% 0 0)` on scroll.

---

## 9. LOOKBOOK PAGE

### 9.1 Layout
Two-row infinite scroll masonry gallery

**Labels**:
- `[ Look Stream ]` — left
- `[ View Matrix ]` — right

### 9.2 Animation
- Images load in with a stagger reveal (bottom-up)
- On hover: slight brightness increase + scale 1.02
- Click opens lightbox modal with prev/next navigation

---

## 10. CART DRAWER

### 10.1 Behavior
- Triggered by clicking "BAG" in header
- Slides in from the right, `translateX(100%)→0`, duration 0.4s, ease `cubic-bezier(0.16, 1, 0.3, 1)`
- Overlay behind it: `rgba(0,0,0,0.5)` fade in
- Close: X button or click overlay

### 10.2 Structure
```
## Bag          [Close ×]
─────────────────────────
[Empty state: "Your bag is empty"]
OR
[Cart items list]
[Subtotal]
[Checkout button]
```

### 10.3 Cart Item Animation
When item is added: slides in from top inside the drawer with a stagger if multiple items

---

## 11. ANIMATIONS — MASTER LIST

### 11.1 Page Transition
```javascript
// Curtain wipe on route change
// Black curtain slides down (enter) then up (exit)
const curtain = document.querySelector('.page-curtain');

// On navigate:
gsap.timeline()
  .to(curtain, { scaleY: 1, transformOrigin: 'top', duration: 0.4, ease: 'power3.in' })
  .to(curtain, { scaleY: 0, transformOrigin: 'bottom', duration: 0.5, ease: 'power3.out', delay: 0.1 });
```

### 11.2 Scroll-based Reveal (Global)
```javascript
// Apply to all [data-reveal] elements
const reveals = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));
```

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
[data-reveal].revealed {
  opacity: 1;
  transform: translateY(0);
}
/* Stagger via delay */
[data-reveal-delay="1"] { transition-delay: 0.1s; }
[data-reveal-delay="2"] { transition-delay: 0.2s; }
[data-reveal-delay="3"] { transition-delay: 0.3s; }
```

### 11.3 Smooth Scroll (Lenis)
```javascript
import Lenis from '@studio-freight/lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
```

### 11.4 Cursor (Custom)
```javascript
// Custom dot cursor that follows mouse
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power3.out' });
  gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.1 });
});

// Grow on hovering links/buttons
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2.5, duration: 0.3 }));
  el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, duration: 0.3 }));
});
```

### 11.5 Text Scramble Effect (Labels)
```javascript
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#░▒▓';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const length = Math.max(this.el.innerText.length, newText.length);
    const promise = new Promise((resolve) => this.resolve = resolve);
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = this.el.innerText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      this.queue.push({ from, to, start, end });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;
    for (let i = 0; i < this.queue.length; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span class="scramble-char">${char}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}
```

Apply to: nav labels on hover, product IDs, system labels like `[ SYS/ZYARAE/0001 ]`

---

## 12. PERFORMANCE OPTIMIZATION

### 12.1 Next.js Image Optimization
```jsx
// Always use Next/Image with proper sizing
import Image from 'next/image';

<Image
  src="/home/hero.png"
  alt="Hero"
  width={900}
  height={1100}
  priority            // Above-fold images ONLY
  quality={85}        // 85 is optimal quality/size balance
  sizes="(max-width: 768px) 100vw, 55vw"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 12.2 Font Loading
```javascript
// next.config.js — preload critical fonts
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google';

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});
```

### 12.3 GSAP Lazy Load
```javascript
// Only import GSAP modules when needed
const { gsap } = await import('gsap');
const { ScrollTrigger } = await import('gsap/ScrollTrigger');
gsap.registerPlugin(ScrollTrigger);
```

### 12.4 Code Splitting
```javascript
// Dynamic import for heavy sections
const PeelReveal = dynamic(() => import('@/components/PeelReveal'), {
  ssr: false,
  loading: () => <div className="peel-placeholder" />
});

const Lookbook = dynamic(() => import('@/components/Lookbook'), { ssr: false });
```

### 12.5 Intersection Observer for Off-screen Content
```javascript
// Don't animate what's not visible — use rootMargin
const observer = new IntersectionObserver(callback, {
  rootMargin: '0px 0px -10% 0px',
  threshold: 0
});
```

### 12.6 CSS Containment
```css
/* Isolate repaint zones for animated sections */
.peel-section,
.marquee-section,
.product-grid {
  contain: layout style paint;
}
```

### 12.7 Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  .marquee-track { animation: none; }
}
```

```javascript
// Respect in GSAP
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  // run animations
}
```

### 12.8 Asset Preloading
```html
<!-- In _document.tsx / layout.tsx head -->
<link rel="preload" as="image" href="/home/hero.png" />
<link rel="preload" as="image" href="/peel-reveal/peel-reveal-img.jpg" />
```

### 12.9 next.config.js
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizeCss: true,
  }
};
```

---

## 13. COMPONENT ARCHITECTURE

```
/app
  /layout.tsx           ← Root layout (fonts, lenis init, cursor)
  /page.tsx             ← Home page
  /wardrobe/page.tsx    ← Product grid
  /genesis/page.tsx     ← About page
  /lookbook/page.tsx    ← Lookbook
  /touchpoint/page.tsx  ← Contact
  /unit/page.tsx        ← Product detail

/components
  /layout
    Navbar.tsx          ← Left nav panel + mobile drawer
    CartDrawer.tsx      ← Slide-in cart
    PageCurtain.tsx     ← Route transition overlay
    CustomCursor.tsx    ← Custom cursor
    Footer.tsx          ← Footer with newsletter

  /home
    Hero.tsx            ← Hero section
    Marquee.tsx         ← Scrolling text ticker
    SplitHeadings.tsx   ← Alternating aligned headings
    AboutBlock.tsx      ← Brand description + terminal card
    PeelReveal.tsx      ← GSAP peel animation section
    CTASection.tsx      ← 3-image call to action
    NewsletterSection.tsx ← Parallax contact/newsletter

  /wardrobe
    FilterBar.tsx       ← Category filter pills
    ProductGrid.tsx     ← Grid of product cards
    ProductCard.tsx     ← Individual card with hover

  /product
    ImageGallery.tsx    ← Main image + minimap thumbnails
    ProductDetails.tsx  ← Info, size, add to bag
    ParallelForms.tsx   ← Related products

  /ui
    Button.tsx
    TextScramble.tsx
    RevealText.tsx      ← Scroll-triggered text reveal

/hooks
  useCart.ts            ← Zustand cart store
  useLenis.ts           ← Smooth scroll instance
  useScrollTrigger.ts   ← GSAP setup hook

/lib
  gsap.ts               ← GSAP initialization + ScrollTrigger
  lenis.ts              ← Lenis config
```

---

## 14. CART STATE (Zustand)

```typescript
import { create } from 'zustand';

interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  image: string;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string, size: string) => void;
  updateQty: (id: string, size: string, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
  total: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (item) => set(state => {
    const exists = state.items.find(i => i.id === item.id && i.size === item.size);
    if (exists) {
      return { items: state.items.map(i =>
        i.id === item.id && i.size === item.size
          ? { ...i, qty: i.qty + 1 } : i
      ), isOpen: true };
    }
    return { items: [...state.items, { ...item, qty: 1 }], isOpen: true };
  }),
  removeItem: (id, size) => set(state => ({
    items: state.items.filter(i => !(i.id === id && i.size === size))
  })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
```

---

## 15. RESPONSIVE BREAKPOINTS

```css
/* Mobile first */
--bp-sm: 640px;
--bp-md: 768px;
--bp-lg: 1024px;
--bp-xl: 1280px;
--bp-2xl: 1440px;
```

| Element | Mobile | Tablet | Desktop |
|---|---|---|---|
| Nav | Hamburger drawer | Hamburger drawer | Left sidebar |
| Hero | Stacked (image below text) | Stacked | Side by side |
| Product grid | 1 col | 2 col | 3 col |
| Peel section | Disabled / simplified | Simplified | Full |
| Font sizes | 60% of desktop | 80% | 100% |
| Marquee speed | 15s | 18s | 20s |

---

## 16. SEO & META

```typescript
// app/layout.tsx
export const metadata = {
  title: 'Zyarae | Store',
  description: 'Crafted comfort, styled vibrance. T-shirts designed for daily comfort.',
  openGraph: {
    title: 'Zyarae',
    description: 'Minimalist fashion for the future.',
    images: ['/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@themaddeveloper_',
  },
};
```

---

## 17. BRAND VOICE — COPY RULES

When generating any text for this site, follow these rules:

1. **Short, fragmented lines** — never full explanatory sentences in headings
2. **Tech/system terminology** — use words like: *transmission, subroutine, shell, unit, node, signal, dispatch, layer, protocol, core*
3. **Lowercase bracketed labels** — `[ Style Shift ]`, `[ SYS/ZYARAE/0001 ]`, `[ Look Stream ]`
4. **No exclamation marks** — ever
5. **Numbered items as "Field Tests"** — `01. Unbody`, `02. Persona Null`
6. **Address written as fictional sci-fi** — `Unit 07, Sector N / Layer 2, South Terminal`
7. **Footer**: `©[year] All modules reserved.`
8. **Anti-fashion language** — reject oldness, trends; position as *systems* not clothes

---

## 18. DEPLOYMENT CHECKLIST

- [ ] All GSAP animations disabled server-side (`typeof window !== 'undefined'` guard)
- [ ] Lenis initialized only client-side
- [ ] Custom cursor hidden on touch devices (`@media (pointer: coarse)`)
- [ ] All images converted to WebP/AVIF
- [ ] `loading="lazy"` on all below-fold images
- [ ] `priority` only on hero images
- [ ] Scroll restoration disabled for page transitions
- [ ] `prefers-reduced-motion` respected everywhere
- [ ] Cart persisted in `localStorage` with Zustand middleware
- [ ] All route transitions cancel in-flight animations on unmount
- [ ] Vercel Edge Network recommended for static assets CDN
- [ ] `next/font` preconnect established before render

---

*End of agents.md — Full Zyarae Store Replication Blueprint*  
*Generated from analysis of https://www.zyarae.store/*
