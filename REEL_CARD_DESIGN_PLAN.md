# Editorial Instagram Reels Spotlight — Design & Architecture Plan

**Project:** Rumsha Atelier (Luxury Makeup Portfolio & Booking)  
**Location:** `/home/kaif/storage/MyProjects/glamup_FE-main/REEL_CARD_DESIGN_PLAN.md`  
**Art Direction:** High-fashion editorial beauty magazine, understated luxury, non-clustered, high engagement.

---

## 1. Executive Summary & Design Vision

Rather than embedding a generic, cluttered Instagram iframe grid or standard square cards, this feature introduces an **Editorial Micro-Cinema Spotlight**: an interactive, floating visual artifact that celebrates viral artistry milestones with museum-grade craftsmanship.

### Core Design Tenets:

1. **Unclustered Luxury (Air & Restraint):** A single or duo curated highlight rather than a noisy wall of 12 reels. Negative space is treated as an active luxury material.
2. **Typography as Art:** The view count (`2.4M`, `1.8M`) is rendered as an oversized Cormorant Garamond serif monument, treating social proof with high-fashion prestige rather than cheap clickbait.
3. **Tactile Micro-Interactions:** Subtle ambient breathing glow, magnetic floating play pill, smooth soundwave tick indicator, and fluid spring physics.
4. **Zero Third-Party Clutter:** Zero iframe slowdowns, zero tracking cookie banners, zero broken Meta tokens. 100% curated and fast.

---

## 2. Spatial Placement & Responsive Behavior

The spotlight is designed to exist in two cohesive modes across the viewport:

### Mode A: The "Floating Backstage Monolith" (Desktop / Large Tablet)

- **Positioning:** Asymmetrically docked between the **Hero Section** and the **Credibility Marquee** (or persistent bottom-right floating luxury capsule with an unobtrusive footprint).
- **Physical Footprint:** 320px width × 460px height.
- **Form Factor:** Asymmetrical arch frame (`border-radius: 999px 999px 24px 24px`) with a 1px deep maroon hairline border (`rgba(74, 14, 23, 0.15)`).
- **Visual Stagger:** Overlaps section boundaries with a subtle negative vertical margin (`-translate-y-12`), breaking boxy grid lines.

### Mode B: The "Bottom Ambient Capsule" (Mobile Viewports)

- **Positioning:** Fixed, bottom-left floating dock (safely elevated above iOS home indicators and booking CTAs).
- **Default State:** A condensed, pill-shaped gold-leaf glass capsule:
  `[ ✦ Watch Viral Look · 2.4M Views ↗ ]` (44px height).
- **Expanded State (On Tap):** Expands upwards with an organic spring animation into a full-bleed bottom-sheet reel card with video preview and direct Instagram redirect.

---

## 3. Anatomy of the Luxury Reel Card

```
┌─────────────────────────────────────────────────────────┐
│  ✦ VIRAL BACKSTAGE MOMENT                               │  <- 10px uppercase tracking-[0.25em] terracotta
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │                                                   │  │
│  │               [ HIGH-RES COVER POSTER ]           │  │  <- Arch-topped frame (999px top radius)
│  │                     (Aspect 9:16)                 │  │     with subtle film grain & warm grading
│  │                                                   │  │
│  │             ┌───────────────────────┐             │  │
│  │             │   ▶ PLAY REEL (0:28)  │             │  │  <- Frosted glass magnetic pill
│  │             └───────────────────────┘             │  │
│  │                                                   │  │
│  │  ılılı AUDIO: Backstage Acoustic · Trending       │  │  <- Live oscillating SVG soundwave bars
│  │                                                   │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│   2.4M                                                  │  <- 5xl Cormorant Garamond Serif in Deep Maroon
│   ORGANIC REEL VIEWS                                    │  <- 11px uppercase subtitle with warm gold dot
│                                                         │
│   "The Royal Crimson Glass Skin Reveal"                 │  <- Editorial italic title
│   A bespoke bridal transformation in natural twilight.  │  <- 12px muted sand narrative
│                                                         │
│   [ Watch on Instagram ↗ ]      [ Book This Look ]      │  <- Minimalist dual action links
└─────────────────────────────────────────────────────────┘
```

### Visual Styling & Design Tokens

- **Card Background:** Warm Alabaster (`#F5EFE6`) with soft glassmorphism backdrop blur (`backdrop-blur-md bg-[#F5EFE6]/80`).
- **Accent Details:** Muted Terracotta (`#8C3A45`) for eyebrows and badges; Deep Maroon (`#4A0E17`) for typography and iconography.
- **Inner Shadow & Border:** 1px hairline border `rgba(74, 14, 23, 0.12)` + faint warm ambient drop shadow (`0 20px 40px -15px rgba(74, 14, 23, 0.08)`).
- **Film Grain & Vignette:** Subtle CSS grain overlay on the video poster to prevent the harsh digital video look and preserve editorial elegance.

---

## 4. Engaging Micro-Interactions & Motion Choreography

1. **Magnetic Hover Dynamics (Desktop):**
   - Cursor hovering over the video poster attracts the "PLAY REEL" button toward the cursor using a spring physics transform (`stiffness: 150, damping: 15`).
2. **Animated Counter Reveal:**
   - When scrolled into view, the view metric counts smoothly from `0` to `2.4M` with an ease-out curve over 1.4 seconds.
3. **Soundwave Tick Pulse:**
   - A miniature 4-bar soundwave icon softly oscillates to indicate audio/trend energy without playing unexpected sound.
4. **Micro-Player Lightbox (Seamless Preview):**
   - Tapping the card opens a centered, luxury cinematic modal with dimmed maroon backdrop (`rgba(42, 8, 13, 0.85)`).
   - Video loops smoothly with option to unmute, accompanied by look details, products used, and direct `"Watch Original on Instagram ↗"` link.
   - Includes a high-conversion `"Inquire About This Look"` CTA that opens the booking drawer pre-selecting the bridal service.

---

## 5. Architecture & Data Model (Admin Controlled)

### Backend Entity Specification (`featured_reels` table)

```sql
CREATE TABLE IF NOT EXISTS featured_reels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL DEFAULT '00000000-0000-0000-0000-000000000001',
  title VARCHAR(255) NOT NULL,
  look_category VARCHAR(100) DEFAULT 'Bridal Glam',
  instagram_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  video_preview_url TEXT,
  view_count_raw BIGINT NOT NULL DEFAULT 1000000,
  view_count_display VARCHAR(50) NOT NULL, -- e.g. "2.4M Views"
  audio_title VARCHAR(150),
  caption_snippet TEXT,
  display_order INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Admin Panel Workflow (`/dashboard/social` or `/dashboard/reels`)

The admin experience is designed for a makeup artist on mobile or laptop:

1. **Simple 1-Minute Entry Form:**
   - **Instagram Reel URL:** Past the share link (`https://www.instagram.com/reel/C.../`).
   - **Headline:** e.g., _"Royal Crimson Bridal Reveal"_.
   - **Views Counter Display:** e.g., `2.4M` or `850K` (with live preview).
   - **Cover Image:** Drag-and-drop video still / screenshot or paste image link.
   - **Audio/Tagline (Optional):** e.g., _"Trending Backstage Audio"_.
   - **Pin to Home / Active Switch:** One toggle to show or hide instantly.
2. **Instant Live Preview:** An in-dashboard card preview displaying exactly how it will appear on the live home page before publishing.

---

## 6. Implementation Phasing & Milestones

| Phase       | Milestone                           | Deliverables                                                                                                                                                |
| :---------- | :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phase 1** | **Backend Schema & API**            | PostgreSQL migration for `featured_reels`, repository methods, public GET endpoint `/api/v1/public/reels`, and admin CRUD routes `/api/v1/dashboard/reels`. |
| **Phase 2** | **Admin Dashboard Interface**       | New `/dashboard/reels` management screen with create/edit modal, live view counter preview, and active toggle.                                              |
| **Phase 3** | **Frontend Micro-Cinema Component** | Build `ReelSpotlightCard.tsx` with Framer Motion spring physics, number counter hook, and responsive floating pill for mobile.                              |
| **Phase 4** | **Lightbox & Engagement Linking**   | Video preview modal with ambient dark maroon backdrop, Instagram deep link, and one-click hook into the booking drawer.                                     |

---

## 7. Why This Beats Standard Templates

- **Zero Iframe Glitches:** Standard Instagram embeds inject heavy tracking scripts, load slowly, and clash with luxury typography.
- **Curated Prestige:** You control the narrative: highlight your all-time greatest viral moments that command luxury booking rates.
- **Fast Performance:** Uses `next/image` with blur placeholder and optimized local video previews, preserving a 95+ Google Lighthouse score.
