# Glamup With Rumsha — Visual Design System

## 1. Design concept

**Direction:** modern luxury beauty editorial.

Use an understated visual system that lets makeup photography carry the visual impact. Avoid the common template look of bright pink gradients, excessive rounded cards, random shadows, and decorative icons.

The design system is centralized. Feature components consume tokens and shared primitives; they do not invent their own colors, radii, shadows, or typography.

## 2. Brand palette

Initial proposed tokens (review against the actual logo and photography before final release):

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#25201F` | Primary text |
| `--color-muted` | `#756B68` | Secondary text |
| `--color-cream` | `#FAF7F2` | Main warm background |
| `--color-surface` | `#FFFFFF` | Cards and form surfaces |
| `--color-rose` | `#B97978` | Restrained brand accent |
| `--color-rose-deep` | `#8E5557` | Accent hover/emphasis |
| `--color-sand` | `#E9DED2` | Soft borders and secondary surfaces |
| `--color-line` | `#E8E1DA` | Dividers and borders |
| `--color-success` | `#28664D` | Success state |
| `--color-warning` | `#94651D` | Warning state |
| `--color-danger` | `#A33F3F` | Error/destructive state |

Do not use the accent for every button, label, and background. Primary CTA may use deep rose with accessible contrast. Keep large content areas cream/white.

## 3. Typography

Use a refined display serif paired with a highly legible sans-serif.

Suggested pairing:
- Display/headings: `DM Serif Display` or `Cormorant Garamond` (choose one).
- Body/UI: `DM Sans` or `Inter` (choose one).

Load fonts locally or through the approved font strategy; avoid loading multiple competing font families. Define font roles centrally:
- Display: hero and selected editorial headings.
- Heading: page and section headings.
- Body: paragraphs and descriptions.
- UI: navigation, forms, buttons, metadata.
- Caption: labels and helper text.

Do not use the display serif for dense dashboard tables or form labels.

## 4. Type scale

Use a consistent responsive scale. Suggested starting values:
- Display XL: 56–72px desktop, 40–48px mobile.
- H1: 40–48px desktop, 32–36px mobile.
- H2: 30–36px.
- H3: 22–26px.
- Body large: 18px.
- Body: 16px.
- Small: 14px.
- Caption: 12px minimum for nonessential metadata only.

Line height should support readability. Avoid oversized all-caps text for long labels.

## 5. Spacing and layout

Use a 4px base spacing scale:
`4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96`.

- Public content max width: approximately 1200px.
- Reading width: approximately 680–760px.
- Dashboard content width: fluid with a sensible maximum.
- Section spacing: generous on public pages, compact and task-focused in dashboard.
- Use consistent horizontal page gutters and responsive container rules.

## 6. Radius, borders, shadows

- Small controls: 8px radius.
- Standard cards/inputs: 10–14px radius.
- Large media/feature panels: 16–20px radius.
- Pill radius only for compact chips and status indicators.
- Prefer thin warm borders over heavy shadows.
- Use one restrained elevation scale; avoid shadows on every container.

## 7. Component visual rules

### Buttons
Variants: primary, secondary, outline, ghost, destructive.
Sizes: sm, md, lg.
One consistent height, radius, focus ring, disabled state, and loading state per size.

### Inputs
Shared height, border, label spacing, placeholder, focus, disabled, and error treatment. Avoid per-page custom input styling.

### Cards
Use only when grouping related information improves scanning. Do not wrap every paragraph or section in a card.

### Status badges
Central map from backend status to label and semantic style. Always include readable text. Do not infer status from payment amount or timestamps.

### Dialogs and sheets
Consistent overlay, focus behavior, close action, and mobile adaptation.

### Tables
Quiet headers, clear row separation, readable density, and explicit empty states.

## 8. Photography and media direction

- Use authentic, high-quality makeup work as the primary visual asset.
- Prefer large editorial crops with enough resolution for desktop and mobile.
- Keep image treatment consistent; avoid mixing unrelated stock photography with real portfolio images.
- Do not apply heavy filters that misrepresent makeup results.
- Use responsive image sizing and modern formats.
- Provide poster/thumbnail for video.
- Do not autoplay video with sound.
- Never publish client imagery without recorded consent.

## 9. Iconography

Use one icon family (Lucide) with consistent stroke weight and sizing. Icons support text; they do not replace labels for important actions. Avoid emoji as interface icons.

## 10. Design tokens implementation

Keep tokens in one central file, for example:
- `src/styles/tokens.css` for CSS variables.
- Tailwind theme/config integration for utility access.
- `src/config/brand.ts` for non-CSS brand metadata only.

`globals.css` imports tokens and defines base styles. Feature components must not introduce raw brand hex values or redefine global typography.

## 11. Design governance

Before creating a new visual variant:
1. Check whether an existing shared component supports the use case.
2. Check whether a token already exists.
3. If a genuine new token/variant is needed, add it centrally.
4. Update this document and shared component.
5. Reuse it across all relevant features.

## 12. Visual QA

Review every route at mobile, tablet, and desktop widths. Check:
- Typography hierarchy.
- Contrast.
- Alignment and spacing.
- Image crop quality.
- Button and form consistency.
- Empty/loading/error states.
- Keyboard focus.
- No overflow or clipped content.
- Dashboard density and scanability.
