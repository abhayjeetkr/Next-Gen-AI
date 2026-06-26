# NextGen AI Platform — Landing Page

Production-grade Next.js 15 SaaS landing page for an AI automation platform.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel
```

One-click deploy: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## Architecture

### Project structure

```
app/
  layout.tsx          — Root layout with all SEO metadata
  page.tsx            — Page composition
  globals.css         — Design tokens, animations, base styles

components/
  Header/             — Fixed nav with scroll-aware glass effect
  Hero/               — Hero section with animated dashboard
  TrustedBy/          — CSS ticker + stats row
  Features/           — Bento grid (desktop) / Accordion (mobile)
  Workflow/           — Four-step process
  Pricing/            — Dynamic pricing engine
  Testimonials/       — Masonry-style testimonial grid
  FAQ/                — Two-column accordion
  Footer/             — Multi-column footer

hooks/
  useMediaQuery.ts    — SSR-safe media query hook
  useActiveFeature.ts — Shared bento/accordion state
  usePricingStore.tsx — Isolated pricing context

data/
  pricing.ts          — Plans, rates, calculatePrice()
  features.ts         — Feature copy and metadata
```

---

## Re-render isolation strategy

**The problem:** Changing currency or billing cycle must not re-render Hero, Features, Testimonials, or Footer.

**The solution:** `PricingProvider` is scoped exclusively around the `<Pricing />` component in `page.tsx`. All other sections are outside the provider boundary. React's Context propagation only re-renders consumers — components that don't call `usePricing()` are completely unaffected.

Within the Pricing section:
- `PricingControls` reads and writes state
- `PlanCard` is wrapped in `React.memo`
- `PriceDisplay` is a tiny isolated leaf that reads state and triggers the shimmer animation — only the price text node updates

Chrome DevTools React Profiler will show zero renders on Hero, Features, Testimonials, or Footer when pricing state changes.

---

## Responsive state persistence (Feature 2)

The Features section uses a shared `activeIndex` from `useActiveFeature`:

- **Desktop (≥1024px):** Renders `<BentoGrid>` — clicking a card calls `setActive(i)`
- **Mobile (<1024px):** Renders `<Accordion>` — tapping a panel calls `toggle(i)`

Because both views consume the same `activeIndex` state from the same hook instance, a viewport resize never loses the user's position. If card 3 is active on desktop and the window is narrowed to mobile, accordion panel 3 opens automatically — no reset, no context loss.

`useIsDesktop()` uses a `MediaQueryList` event listener that hydrates on the client. The initial server render defaults to the mobile layout (safer for SSR) and the correct layout is applied after hydration with no flash.

---

## Dynamic pricing engine

```ts
calculatePrice(planKey, currency, billing)
// → price in local currency, annual discount applied
```

Rules:
- Base prices are in USD
- `rates` converts USD → INR (×83) or EUR (×0.92)
- Annual billing applies a 20% discount
- `Math.round()` ensures clean integers in all currencies

No prices are hardcoded in components. All values flow from `data/pricing.ts`.

---

## Performance optimizations

| Technique | Where |
|---|---|
| `React.memo` on every section component | All section components |
| Scoped `PricingProvider` context | Prevents pricing rerenders propagating |
| `IntersectionObserver` for feature card animations | `FeatureCard` |
| CSS-only ticker animation | `TrustedBy` |
| `passive: true` on scroll listener | `Header` |
| `will-change` on animated elements | CSS animations |
| Font `display=swap` | Google Fonts URL |
| `preconnect` for fonts | `layout.tsx` |
| Server components by default | `TrustedBy`, `Workflow`, `Testimonials`, `Footer` |
| No animation libraries (pure CSS) | All animations |

---

## SEO implementation

All metadata is set in `app/layout.tsx` using Next.js 15's native `Metadata` API:

- `<title>` and `<meta name="description">`
- `keywords` meta tag
- `canonical` URL
- Open Graph (title, description, image, type, locale)
- Twitter Card (summary_large_image)
- Robots meta with Google-specific directives
- Proper `h1 → h2 → h3` heading hierarchy
- `aria-label` on all sections and landmark roles
- Alt text on all meaningful images
- All content in crawlable HTML (no JS-gated text)

---

## Motion system

| Type | Duration | Easing |
|---|---|---|
| Hero entry | 400ms | ease-out |
| Hero sub/CTA | 400ms + 100/200ms delay | ease-out |
| Feature card stagger | 80ms × index | ease-out |
| Accordion open | 350ms | ease-in-out |
| Hover transform | 150–180ms | ease-out |
| Price shimmer | 600ms | ease-out |
| Dashboard float | 4s | ease-in-out (infinite) |
| Ticker scroll | 22s | linear (infinite) |

Total entry sequence completes in ≤500ms. `prefers-reduced-motion` disables all animations via a global CSS media query.

---

## Accessibility

- Skip-to-content link
- All interactive elements are focusable with visible `:focus-visible` ring
- Accordion uses `aria-expanded`, `aria-controls`, `role="region"`, and `aria-labelledby`
- Pricing toggle uses `role="radio"` and `aria-checked`
- Testimonials use `aria-label` on the section and `<blockquote>` for quotes
- FAQ items use full ARIA accordion pattern
- Color contrast meets WCAG AA for all text on background combinations
- `aria-live="polite"` on price display for screen reader announcements
- All decorative elements have `aria-hidden="true"`
