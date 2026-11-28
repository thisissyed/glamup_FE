# Design & Architecture Implementation Plan

## Glamup with Rumsha — Editorial Beauty Portfolio & Appointment Booking

**Platform:** Next.js 16.4.6 (App Router) · React 19.3.0 · TypeScript 5 Strict · Tailwind CSS v4 · Turbopack

---

## 1. Executive Summary & Creative Vision

### 1.1 The Creative Vision: Editorial High Artistry

**Glamup with Rumsha** is conceived not as a standard booking portal or SaaS-like card layout, but as a **digital editorial spread in the lineage of _Vogue India_, _Harper's Bazaar_, and _Kinfolk_**.

Every touchpoint exudes quiet luxury, tactile warmth, and haute couture makeup artistry:

- **Atmospheric Palette:** Warm alabaster (`#F5EFE6`) canvas, soft sand tones (`#EAE0D5`), rich deep maroon (`#4A0E17`), and muted terracotta (`#8C3A45`).
- **Editorial Typography:** High-contrast serif headlines in _Cormorant Garamond_ paired with modern, legible humanist sans-serif _Plus Jakarta Sans_.
- **Anti-Grid Asymmetry:** Arched silhouettes (`rounded-t-full`), asymmetric editorial overlaps, 1px delicate hairlines (`rgba(74, 14, 23, 0.15)`), and generous negative space.
- **Sensory Micro-Interactions:** Draggable Before/After skin comparison slider, spring-damped custom cursor with magnetic hover scaling, Lenis momentum scrolling, and an accordion service menu with fluid spring height transitions.
- **Conversion-Grade Booking Experience:** A 3-step right-hand drawer that keeps the client immersed in the editorial environment while effortlessly guiding them from service selection and real-time slot selection to a validated Zod Server Action submission.

---

## 2. Design System & Token Specification

### 2.1 Color Palette & Surfaces

```css
:root {
  /* Editorial Palette */
  --color-alabaster: #f5efe6; /* Primary Canvas & Background */
  --color-sand: #eae0d5; /* Secondary Tonal Surfaces & Chips */
  --color-maroon: #4a0e17; /* Deep Editorial Maroon (Typography & Primary Accents) */
  --color-terracotta: #8c3a45; /* Warm Terracotta (Hover States, Subheadings & Badges) */
  --color-hairline: rgba(
    74,
    14,
    23,
    0.15
  ); /* 1px Architectural Dividing Lines */
  --color-hairline-light: rgba(74, 14, 23, 0.08);

  /* Text Accents & Overlays */
  --color-maroon-muted: rgba(74, 14, 23, 0.7);
  --color-sand-translucent: rgba(234, 224, 213, 0.75);
  --color-maroon-scrim: rgba(74, 14, 23, 0.88);
}
```

### 2.2 Typography Hierarchy

Configured using `next/font/google` with CSS variables and `display: swap` (zero `@import`):

- **Display Serif:** `Cormorant_Garamond` (weights: `300`, `400`, `500`, `600`, with italic variants).
  - Editorial Headlines: `font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight font-normal leading-[0.95]`
  - Emphasized Words: Italic styling (e.g. _quiet_, _luminous_, _intimate_)
- **Body & Functional Sans:** `Plus_Jakarta_Sans` (weights: `300`, `400`, `500`, `600`).
  - Eyebrows & Overlines: `font-sans text-xs uppercase tracking-[0.25em] font-medium text-terracotta`
  - Body Text: `font-sans text-base md:text-lg leading-relaxed text-maroon/80 font-light`
  - Form Fields & Details: `font-sans text-sm tracking-wide text-maroon font-normal`

### 2.3 Non-Boxy Geometric Language

- **Architectural Arches:** `rounded-t-[12rem] md:rounded-t-[18rem]` for hero portraits and key gallery hero treatments.
- **Organic Diagonal Radii:** `rounded-tr-[4rem] rounded-bl-[4rem]` for landscape compositions.
- **Hairlines over Cards:** Zero shadow boxes or bordered card grids. Content blocks are bounded solely by `border-b border-hairline` and generous vertical rhythm (`py-16 md:py-24`).
- **Overlapping Typography:** Negative top/bottom margins allowing oversized serif titles to cross image boundaries.

---

## 3. Next.js 16 Architectural Contract & Non-Negotiables

### 3.1 Strict Next.js 16 Standard

- **Next.js Version:** `16.4.6` (App Router)
- **React Version:** `19.3.0`
- **Turbopack:** Primary bundler (no legacy webpack configurations; all Turbopack rules top-level in `next.config.ts`).
- **Node Environment:** `>= 20.9.0` (Active: `v22.23.5`).

### 3.2 Async Request APIs

- In Next.js 16, `params`, `searchParams`, `cookies()`, `headers()`, and `draftMode()` are strictly Promises.
- All dynamic routes and layouts must use `await`:
  ```tsx
  // Example page signature:
  export default async function Page(props: PageProps<"/">) {
    const searchParams = await props.searchParams;
    // ...
  }
  ```

### 3.3 Cache Components & Invalidation

- Enabled `cacheComponents: true` in `next.config.ts`.
- **Static Content Sections:** Hero, Marquee, Works Data, Services List, The Process, Testimonials, and Footer are Server Components marked with `'use cache'`, tagged with `cacheTag('atelier-editorial')`, and configured with `cacheLife('max')`.
- **Dynamic & Time-Dependent Isolation:**
  - Date picking, availability logic, and booking timers **must never run inside cached server components**.
  - All calendar slots and client availability are rendered inside Client Components (`'use client'`) or wrapped inside `<Suspense fallback={<CalendarSkeleton />}>`.
- **Cache Revalidation:** Cache updates inside Server Actions call `revalidateTag('atelier-editorial', 'max')`.

### 3.4 Request Interception: `proxy.ts` (Never `middleware.ts`)

- In Next.js 16, request interception is standardized in `proxy.ts` exporting `proxy` (Node.js runtime).
- `middleware.ts` is strictly prohibited. Security headers (`CSP`, `HSTS`, `X-Content-Type-Options`) and rate limiting hooks reside in `src/proxy.ts`.

### 3.5 React Compiler (`babel-plugin-react-compiler`)

- Configured `reactCompiler: true` in `next.config.ts`.
- Clean, idiomatic components without boilerplate `useMemo` or `useCallback` unless profiling indicates necessity.

### 3.6 Next 16 Image Directives

- Hero portrait uses `preload={true}` (the legacy `priority` is deprecated in Next 16).
- Image configuration specifies `qualities: [75, 85, 90]` in `next.config.ts`.
- Remote patterns configured for secure CDNs (`images.unsplash.com`).
- Every image requires explicit `sizes` and lightweight base64 `blurDataURL` for zero Cumulative Layout Shift (CLS).

### 3.7 Server Actions with React 19 `useActionState`

- Booking submission implemented as an isolated Server Action (`'use server'`).
- Validated via strict Zod schema (`bookingSchema`).
- Consumed in the Client booking drawer with `const [state, formAction, isPending] = useActionState(submitBookingAction, initialState)`.
- Anti-spam honeypot field (`website` hidden input).

---

## 4. Section-by-Section Engineering Breakdown

```mermaid
flowchart TD
    Layout["Root Layout (Fonts, Lenis SmoothScroll, CustomCursor, BookingDrawerProvider)"]
    Layout --> Nav["01. Fixed Editorial Navigation"]
    Layout --> Hero["02. Hero Section (Parallax Arched Portrait + Overlapping Serif)"]
    Layout --> Marquee["03. Credibility Marquee (Vogue India, Elle, Harper's Bazaar)"]
    Layout --> Gallery["04. Selected Works Gallery (Filterable Masonry + Before/After Lightbox)"]
    Layout --> Services["05. Services Menu (Expandable Editorial Accordion)"]
    Layout --> Process["06. The Craft & Process (Sticky Step-by-Step Methodology)"]
    Layout --> Testimonials["07. Testimonials & Numbers (Auto-Rotating Quotes & Stats)"]
    Layout --> Footer["08. Closing Statement & Hairline Minimalist Footer"]
    Layout --> Drawer["Global Booking Drawer (3-Step Context-Driven Modal)"]
```

---

### Section 1: Fixed Editorial Navigation (`src/components/navigation/EditorialNav.tsx`)

- **Visuals:** Floating fixed bar, transparent at the top, transitioning to frosted alabaster blur (`bg-[#F5EFE6]/80 backdrop-blur-md border-b border-hairline`) once scrolled past 40px.
- **Left:** Monogram "AR" in Cormorant Garamond serif with delicate letter spacing.
- **Center (Desktop):** Understated tracking links: `Selected Works`, `Services`, `The Craft`, `Accolades`.
- **Right:** Pill-shaped deep maroon button: `"Book Appointment"` triggering the global booking drawer.
- **Mobile:** Minimalist hamburger trigger opening an editorial full-screen overlay with staggered link entrance.

### Section 2: Editorial Hero Spread (`src/components/sections/HeroSection.tsx`)

- **Server Component:** Marked with `'use cache'` and `cacheLife('max')`.
- **Left Column:**
  - Eyebrow: `ATELIER & HIGH ARTISTRY · MUMBAI / GLOBAL`
  - Headline: _"The art of quiet radiance."_ Staggered, oversized Cormorant typography with italic emphasis on _quiet_, overlapping the right portrait.
  - Subtitle: Bespoke bridal couture, editorial runways, and private masterclasses celebrating natural bone structure and illuminated skin finishes.
  - Action Group: Primary CTA `"Reserve Consultation"` (opens drawer) + subtle underlined text link `"Explore Works"`.
- **Right Column:**
  - Tall architectural arch frame (`rounded-t-[14rem] overflow-hidden border border-hairline`).
  - Next 16 `<Image>` with `preload={true}`, `sizes="(max-width: 768px) 100vw, 50vw"`.
  - Subtle vertical parallax scroll effect driven by Framer Motion (`useScroll`, `useTransform`).
  - Floating badge overlapping the arch base: `"Vogue India Beauty Honors 2024"`.

### Section 3: Credibility Marquee (`src/components/sections/CredibilityMarquee.tsx`)

- **Visuals:** Full-width soft sand strip (`bg-sand text-maroon py-5 border-y border-hairline`).
- **Content:** Seamless infinite loop:
  `VOGUE INDIA ✦ HARPER'S BAZAAR ✦ ELLE ✦ LAKMÉ FASHION WEEK ✦ 12 YEARS OF CRAFT ✦ 400+ BRIDAL HEIRLOOMS ✦ ARCHITECTURAL DIGEST`
- **Reduced Motion:** If `prefers-reduced-motion` is active, the marquee displays as a clean, static, centered publication list.

### Section 4: Selected Works Gallery & Before/After Lightbox (`src/components/gallery/`)

- **Filter Bar:** Editorial filter pills with dynamic count badges:
  - `All Looks (9)` · `Bridal Couture (3)` · `Editorial & Runway (3)` · `Skin & Glow (3)`
- **Masonry Layout:** Staggered 3-column asymmetric layout (mix of 4:5 portrait, 3:4 classic, and 16:10 wide-angle).
- **Interactive Card:**
  - Arched and organic corner treatments.
  - Desktop hover: 1.04x smooth scale over 0.7s; frosted glass pill floating into view displaying: `Client · Campaign · Skin Finish`.
  - Mobile/Touch: Captions display cleanly beneath the imagery.
- **Before/After Interactive Lightbox:**
  - Clicking any look opens a full-screen deep maroon frosted modal (`bg-[#4A0E17]/95 backdrop-blur-2xl`).
  - Focus trapped, `Escape` key listener, scroll-locked.
  - Interactive slider: Drag-handle with pointer events (`touch-action: none`), dynamic CSS `clip-path: inset(0 0 0 ${sliderPos}%)`.
  - Accessible slider handle with `role="slider"`, `aria-valuenow`, and keyboard arrow navigation.
  - Details panel: Full look breakdown, products used, campaign notes, and a direct `"Book a Look Like This"` button that opens the drawer pre-populated with that service.

### Section 5: Services Menu Accordion (`src/components/sections/ServicesAccordion.tsx`)

- **Layout:** Full-width editorial rows separated by 1px hairlines:
  - `01 / BRIDAL COUTURE & HEIRLOOM`
  - `02 / HIGH EDITORIAL & RUNWAY`
  - `03 / PRIVATE ARTISTRY MASTERCLASS`
  - `04 / RED CARPET & OCCASION`
- **Accordion Mechanism:**
  - Clicking a row triggers an animated height expansion (`framer-motion`).
  - Expanded content shows: Editorial summary, detailed inclusions list, session duration (e.g. 180 min), investment tier, and `"Reserve This Service"` action button.

### Section 6: The Craft & Process (`src/components/sections/ProcessSection.tsx`)

- **Layout:** Two-column editorial spread.
- **Left Column (Sticky):** Sticky editorial heading `"The Discipline of Radiance"` with a vertical progress hairline indicator linked to scroll progress.
- **Right Column (Sequential Steps):**
  - `01. The Diagnostic Consultation` — Facial anatomy review, lighting context, skin tone mapping.
  - `02. Couture Skin Preparation` — Targeted micro-massage, lymphatic prep, cellular hydration.
  - `03. Precision Architectural Artistry` — Featherweight micro-concealing, dimension sculpting, customized lip blending.
  - `04. All-Day Longevity & Setting` — Molecular setting mists, photographic shine-control, touch-up kit curation.
- Giant faint background numerals (`01`, `02`, `03`, `04`) in Cormorant Garamond.

### Section 7: Testimonials & Numbers (`src/components/sections/TestimonialsSection.tsx`)

- **Visuals:** Monolithic deep maroon canvas (`bg-maroon text-alabaster rounded-[3rem] p-10 md:p-20 my-16`).
- **Quotes Carousel:**
  - Auto-rotates every 6.5s with smooth cross-fade.
  - Pauses on hover and keyboard focus (`aria-live="polite"`).
  - Prominent quotes from celebrity brides, creative directors, and fashion editors.
- **Key Accolades & Statistics:**
  - `12` Years of Artistry
  - `400+` Weddings Worldwide
  - `60+` High Fashion Covers
  - `9` Global Fashion Capitals (Mumbai, Milan, Paris, Dubai, London)

### Section 8: Closing Statement & Hairline Footer (`src/components/sections/EditorialFooter.tsx`)

- **Closing CTA:** Giant centered serif headline: _"Your most luminous self awaits."_ with a large pill-shaped booking button.
- **Hairline Footer:**
  - Top divider: 1px hairline border.
  - Studio Coordinates: Bandra West, Mumbai & Global Destination Availability.
  - Direct Concierge: `concierge@Rumsharao.com` · `+91 98200 00000`.
  - Social Links: Instagram (`@Rumsharaoatelier`), Vogue Archive, Pinterest.
  - Copyright, Terms of Artistry, and Privacy Policy.

---

## 5. Booking Drawer Workflow & State Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Client as User / Client
    participant UI as Drawer Client Component
    participant Cal as Calendar / Availability Engine
    participant SA as Next.js 16 Server Action
    participant DB as Backend / Email Notification

    Client->>UI: Clicks "Book Appointment" / "Reserve This Service"
    UI->>UI: Opens Drawer (Scroll locked, Lenis disabled)

    rect rgb(245, 239, 230)
    Note over Client,UI: Step 1: Service Selection
    Client->>UI: Selects Service (e.g. Bridal Couture)
    UI->>UI: Transitions to Step 2 (AnimatePresence)
    end

    rect rgb(234, 224, 213)
    Note over Client,Cal: Step 2: Date & Slot Selection
    Client->>Cal: Selects Date (past dates & Sundays disabled)
    Cal->>UI: Queries `lib/availability.ts` slots for selected date
    Client->>UI: Chooses time slot (e.g. 10:00 AM)
    UI->>UI: Transitions to Step 3
    end

    rect rgb(74, 14, 23)
    Note over Client,SA: Step 3: Guest Details & Server Action
    Client->>UI: Enters Name, Email, Phone, Event Notes
    Client->>UI: Submits Form
    UI->>SA: submitBookingAction(formData) [useActionState]
    SA->>SA: Validates via Zod (Checks Honeypot 'website')
    SA->>DB: Records booking reservation / Triggers notification
    SA-->>UI: Returns { success: true, bookingId: 'AR-2026-X9' }
    UI->>Client: Displays Editorial Confirmation & Add-to-Calendar
    end
```

### 5.1 Drawer Step Progression

1. **Step 1: Curated Service Selection**
   - Service cards with pricing, duration, and inclusions summary.
   - Pre-selected if triggered from the Services accordion or Lightbox.
2. **Step 2: Client-Side Interactive Calendar**
   - Pure Client Component (`BookingCalendar.tsx`). Zero server caching dependencies.
   - Month-to-month calendar navigation.
   - Intelligent constraints: Past dates disabled; Sundays blocked; peak wedding seasons marked.
   - Time slot selection pills (Morning, Afternoon, Evening) with real-time availability states.
3. **Step 3: Client Details & Submission**
   - Minimalist underline inputs (`border-b border-hairline focus:border-maroon bg-transparent`).
   - Fields: Full Name, Email, Phone, Event Location/Venue, Special Requests/Skin Notes.
   - Hidden Honeypot input (`name="website"`) for automated spam defense.
   - Server Action submission via React 19 `useActionState` with inline field error feedback.
4. **Step 4: Editorial Success Screen**
   - Confirmation badge with reservation code (`AR-BOOKING-XXXX`).
   - Detailed breakdown of selected date, slot, and service.
   - Concierge contact instructions and `.ics` calendar invitation download.

---

## 6. Motion & Sensory Design System

### 6.1 Lenis Momentum Scrolling

- Initialized in `SmoothScrollProvider.tsx` wrapping the App Router root.
- Integrated with `data-lenis-prevent` on overlays, the booking drawer, and the lightbox to prevent scroll-leakage.
- Gracefully disabled when `prefers-reduced-motion` is detected.

### 6.2 Spring-Damped Custom Cursor (`src/components/ui/CustomCursor.tsx`)

- Active exclusively on devices supporting `(hover: hover) and (pointer: fine)`.
- **Resting State:** 12px deep maroon filled circle following the pointer with smooth spring damping.
- **Interactive Hover State:** Expands to a 42px translucent ring with a 1px border when hovering over `button`, `a`, or elements with `data-cursor="pointer"`.
- Native cursor hidden via CSS class `.has-custom-cursor` only after pointer detection.

### 6.3 Reusable `<Reveal>` Animation Primitive (`src/components/ui/Reveal.tsx`)

```tsx
"use client";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.9,
  yOffset = 24,
  className = "",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Editorial cubic-bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

## 7. Imagery & Assets Matrix

A curated suite of 9+ high-resolution luxury beauty portraits with `before` and `after` imagery will be stored in `public/works/` and structured in `src/lib/works.ts`:

| ID        | Title / Campaign               | Category           | Aspect Ratio | Frame Geometry                | Skin Finish              |
| :-------- | :----------------------------- | :----------------- | :----------- | :---------------------------- | :----------------------- |
| `look-01` | _The Royal Jaipur Bride_       | Bridal Couture     | 4:5 Portrait | Arched Top (`rounded-t-full`) | Luminous Dewy Glass      |
| `look-02` | _Raw Silk & Saffron_           | Bridal Couture     | 3:4 Classic  | Soft Beveled Corners          | Velvet Matte             |
| `look-03` | _Vogue India: Modern Minimal_  | Editorial & Runway | 16:10 Wide   | Asymmetric Radii              | Ultra Glazed High-Gloss  |
| `look-04` | _Monochrome Sclera & Gold_     | Skin & Focus       | 4:5 Portrait | Organic Oval                  | Warm Amber Glow          |
| `look-05` | _The Parisian Atelier Shoot_   | Editorial & Runway | 3:4 Classic  | Arched Top                    | Flawless Natural Satin   |
| `look-06` | _Terracotta Sunset Glow_       | Skin & Focus       | 4:5 Portrait | Clean Hairline Border         | Radiant Sun-Kissed       |
| `look-07` | _Heirloom Kundan Bridal_       | Bridal Couture     | 3:4 Classic  | Arched Top                    | Translucent Porcelain    |
| `look-08` | _Crimson Couture Lip Focus_    | Skin & Focus       | 16:10 Wide   | Organic Diagonal              | High-Precision Satin Lip |
| `look-09` | _Lakmé Haute Couture Nocturne_ | Editorial & Runway | 4:5 Portrait | Soft Beveled Corners          | Sculpted Ethereal Bronze |

Each entry includes pre-computed lightweight base64 `blurDataURL` strings for instantaneous placeholder rendering without layout shifts.

---

## 8. Step-by-Step Implementation Roadmap

```mermaid
gantt
    title Glamup with Rumsha Implementation Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundations
    Dependencies & Next 16 Config       :p1_1, 2026-11-28, 1d
    Design Tokens & Google Fonts        :p1_2, after p1_1, 1d
    section Phase 2: Core Data & Schemas
    Zod Contracts & Availability Engine  :p2_1, after p1_2, 1d
    Curated Works & Services Data       :p2_2, after p2_1, 1d
    section Phase 3: Motion & Providers
    Lenis Scroll & Custom Cursor        :p3_1, after p2_2, 1d
    Reveal Primitive & Drawer Context   :p3_2, after p3_1, 1d
    section Phase 4: Sections & Gallery
    Hero & Credibility Marquee          :p4_1, after p3_2, 1d
    Masonry Gallery & Lightbox Slider   :p4_2, after p4_1, 1d
    Services, Process & Testimonials    :p4_3, after p4_2, 1d
    section Phase 5: Booking & Actions
    3-Step Drawer & Client Calendar     :p5_1, after p4_3, 1d
    Server Action & Honeypot Submission :p5_2, after p5_1, 1d
    section Phase 6: SEO & Verification
    Metadata, JSON-LD & OG Image        :p6_1, after p5_2, 1d
    Build, Typecheck, Lint & E2E Verification :p6_2, after p6_1, 1d
```

### Phase 1: Environment & Next.js 16 Foundation Setup

- [ ] Install missing motion and styling dependencies: `framer-motion` (or `motion`), `lenis`, and `babel-plugin-react-compiler`.
- [ ] Configure `next.config.ts`:
  - `cacheComponents: true`
  - `reactCompiler: true`
  - `images`: declare `qualities: [75, 85, 90]`, remote patterns for Unsplash CDN.
- [ ] Configure typography in `src/app/layout.tsx`: `Cormorant_Garamond` and `Plus_Jakarta_Sans` via `next/font/google`.
- [ ] Update `src/app/globals.css` with CSS variables for Alabaster, Sand, Maroon, Terracotta, and Hairlines.

### Phase 2: Static Mock Data, Contracts & Zod Schemas

- [ ] `src/lib/schemas.ts`: Zod schema for appointment booking (`bookingSchema`) with phone regex, email, service selection, and honeypot validation.
- [ ] `src/lib/works.ts`: 9+ curated luxury works with high-res before/after URLs, aspect ratios, categories, finishes, and blurDataURLs.
- [ ] `src/lib/services.ts`: 4 luxury service offerings with durations, pricing, and editorial bullet points.
- [ ] `src/lib/testimonials.ts`: Quotes, author credentials, and studio stats.
- [ ] `src/lib/availability.ts`: Client availability engine generating realistic booking slots while disabling past dates and Sundays.

### Phase 3: Global Providers & Motion Primitives

- [ ] `src/components/providers/SmoothScrollProvider.tsx`: Lenis momentum scrolling instance with reduced motion fallback.
- [ ] `src/components/providers/BookingDrawerContext.tsx`: React Context for opening/closing the booking drawer and selecting services dynamically.
- [ ] `src/components/ui/CustomCursor.tsx`: Magnetic spring cursor for mouse devices.
- [ ] `src/components/ui/Reveal.tsx`: Reusable viewport reveal primitive.

### Phase 4: Editorial Landing Page Sections

- [ ] `src/components/navigation/EditorialNav.tsx`: Monogram, desktop links, booking button, mobile menu.
- [ ] `src/components/sections/HeroSection.tsx`: Cached server component, parallax arch frame, `preload` Next 16 `<Image>`.
- [ ] `src/components/sections/CredibilityMarquee.tsx`: Infinite loop marquee with reduced-motion static view.
- [ ] `src/components/gallery/WorksGallery.tsx`: Filterable 3-column asymmetric masonry layout.
- [ ] `src/components/gallery/BeforeAfterLightbox.tsx`: Full-screen modal with interactive drag slider and arrow-key accessibility.
- [ ] `src/components/sections/ServicesAccordion.tsx`: Height-animated interactive accordion.
- [ ] `src/components/sections/ProcessSection.tsx`: Sticky left title with scroll-linked progress indicator and 4 steps.
- [ ] `src/components/sections/TestimonialsSection.tsx`: Monolithic deep maroon auto-rotating quotes and statistics.
- [ ] `src/components/sections/EditorialFooter.tsx`: Closing statement and minimalist hairline footer.

### Phase 5: 3-Step Booking Drawer & Server Action

- [ ] `src/actions/booking.ts`: `'use server'` action validating form data with Zod, checking honeypot, and returning typed field errors.
- [ ] `src/components/booking/BookingDrawer.tsx`: Slide-over drawer with 48px left radius, blurred scrim, Esc to close, focus trap.
- [ ] `src/components/booking/BookingCalendar.tsx`: Pure client calendar with month navigation and slot pills.
- [ ] `src/components/booking/BookingForm.tsx`: Underline inputs, `useActionState`, pending states, and success confirmation view.

### Phase 6: SEO, OpenGraph & Metadata

- [ ] `src/app/layout.tsx`: Title template, meta description, favicon, OpenGraph and Twitter cards.
- [ ] `src/app/opengraph-image.tsx`: Dynamic ImageResponse graphic with Cormorant Garamond title and maroon palette.
- [ ] `src/app/sitemap.ts` and `src/app/robots.ts`.
- [ ] JSON-LD structured data for `BeautySalon` / `Person`.

### Phase 7: Verification & Build Gates

- [ ] `npm run typecheck`: 0 TypeScript errors.
- [ ] `npm run lint`: 0 ESLint warnings/errors.
- [ ] `npm test`: All unit and integration test suites passing.
- [ ] `npm run build`: Production compilation succeeds with zero dynamic server errors and clean static page generation.
- [ ] Viewport testing at 360px, 768px, 1280px, and 1920px.

---

## 9. Verification & Acceptance Checklist

| Requirement              | Target Standard                                                        | Verification Method                        |
| :----------------------- | :--------------------------------------------------------------------- | :----------------------------------------- |
| **Next.js 16 Caching**   | `cacheComponents: true` active, `'use cache'` on static sections       | `npm run build` static outputs             |
| **Async Request APIs**   | All `params`/`searchParams` awaited                                    | `npm run typecheck` & build log inspection |
| **No Legacy Middleware** | `proxy.ts` used, `middleware.ts` absent                                | Directory audit & Next.js build trace      |
| **React Compiler**       | `reactCompiler: true` active                                           | `next.config.ts` build verification        |
| **Image Optimization**   | `preload` on hero, zero `priority`, blur placeholders                  | Network tab & Lighthouse CLS = 0           |
| **Design Language**      | Alabaster/Sand/Maroon/Terracotta, Cormorant + Plus Jakarta             | Visual review & token consistency          |
| **Motion Accessibility** | Lenis, Parallax & Marquee disable on `prefers-reduced-motion`          | Media query emulation test                 |
| **Interactive Lightbox** | Draggable Before/After slider with `role="slider"` keyboard navigation | Touch & Keyboard arrow test                |
| **Booking Drawer**       | 3-step slide-over, client calendar, Zod Server Action with honeypot    | End-to-end booking flow submission         |
| **Performance**          | Lighthouse 90+ across Performance, Accessibility, SEO                  | Lighthouse CLI / DevTools audit            |
| **Git Safety**           | **Zero git commits or pushes without explicit user command**           | `git status` verification                  |

---

_Authored by Antigravity · Senior Creative Front-End Engineer & Art Director_
