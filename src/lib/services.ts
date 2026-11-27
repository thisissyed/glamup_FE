export interface AtelierService {
  id: string;
  backendId?: string;
  index: string;
  title: string;
  tagline: string;
  durationMinutes: number;
  priceFormatted: string;
  basePrice: number;
  inclusions: string[];
  description: string;
}

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: "bridal-couture",
    backendId: "11111111-1111-1111-1111-111111111111",
    index: "01",
    title: "Bridal Couture & Heirloom",
    tagline: "Timeless grandeur crafted for heritage weddings and high-definition photography.",
    durationMinutes: 180,
    priceFormatted: "₹15,000",
    basePrice: 15000,
    inclusions: [
      "Comprehensive pre-wedding skin diagnostic & hydration protocol",
      "Airbrush or bespoke HD radiant complexion sculpting",
      "High-fashion couture hair styling & dupatta/jewelry setting",
      "Silk mink eyelashes & bespoke lip blend touch-up kit",
      "All-day tear-proof and humidity-resistant longevity setting",
    ],
    description:
      "A 3-hour immersive bridal suite session designed around your photographer's schedule, ensuring effortless radiance from dawn pheras to midnight receptions.",
  },
  {
    id: "engagement-glam",
    backendId: "33333333-3333-3333-3333-333333333333",
    index: "02",
    title: "Engagement & Sangeet Glam",
    tagline: "High-voltage luminosity engineered for dance floors, candlelit banquets, and stage lighting.",
    durationMinutes: 120,
    priceFormatted: "₹8,000",
    basePrice: 8000,
    inclusions: [
      "Custom skin illumination with micro-pearl reflex primers",
      "Graphic or smoked eye definition tailored to jewelry palette",
      "Contemporary hair textures (Hollywood waves, textured braids)",
      "Complimentary touch-up powder & long-stay liquid lip vial",
    ],
    description:
      "Modern, striking glamour that moves with you under spotlighting and dynamic celebration, accentuating bone structure with radiant precision.",
  },
  {
    id: "party-reception",
    backendId: "22222222-2222-2222-2222-222222222222",
    index: "03",
    title: "Editorial & Red Carpet Artistry",
    tagline: "Runway-grade dimension, minimalist skin, and modern graphic sophistication.",
    durationMinutes: 90,
    priceFormatted: "₹5,000",
    basePrice: 5000,
    inclusions: [
      "Editorial skin prep featuring lymphatic drainage massage",
      "Camera-ready zero-flashback base balancing",
      "Bespoke eyebrow feathering and monochromatic accents",
      "Sleek or relaxed editorial hair finishes",
    ],
    description:
      "Designed for high-profile attendees, magazine editorials, and cocktail galas desiring refined elegance without heavy mask-like layering.",
  },
  {
    id: "private-masterclass",
    index: "04",
    title: "Private Artistry Masterclass",
    tagline: "One-on-one personal couture beauty mentorship and product audit.",
    durationMinutes: 150,
    priceFormatted: "₹10,000",
    basePrice: 10000,
    inclusions: [
      "Full vanity & vanity-kit diagnostic audit",
      "Anatomy-specific cheekbone sculpting & eye contouring",
      "Curated luxury product recommendations tailored to your undertone",
      "Hands-on day-to-night transformation technique coaching",
    ],
    description:
      "An intimate 2.5-hour private workshop deciphering professional backstage secrets tailored directly to your lifestyle and facial architecture.",
  },
];
