export interface EditorialWork {
  id: string;
  title: string;
  category: "bridal" | "editorial" | "skin";
  aspectRatio: "4:5" | "3:4" | "16:10";
  frameStyle: "arch" | "soft-corner" | "organic-diagonal";
  client: string;
  campaign: string;
  finish: string;
  image: string;
  beforeImage: string;
  description: string;
  blurDataURL: string;
}

// Lightweight neutral blur placeholder (1x1 data url)
const DEFAULT_BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP89+1bPQAIjANiYIbycAAAAABJRU5ErkJggg==";

export const EDITORIAL_WORKS: EditorialWork[] = [
  {
    id: "look-01",
    title: "The Royal Udaipur Heirloom",
    category: "bridal",
    aspectRatio: "4:5",
    frameStyle: "arch",
    client: "Meera Singhania",
    campaign: "Heritage Palace Wedding",
    finish: "Luminous Dewy Glass Skin",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=80",
    description:
      "Ultra-fine micro-concealing, customized rose-gold highlights on temple planes, and sealed with long-wear botanical floral mists for 16-hour endurance.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-02",
    title: "Raw Silk & Saffron Minimal",
    category: "bridal",
    aspectRatio: "3:4",
    frameStyle: "soft-corner",
    client: "Aanya & Kabir",
    campaign: "Intimate Alibaug Vows",
    finish: "Velvet Sculpted Satin",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
    description:
      "Monochromatic warm amber washes across eyes, delicate winged tight-lining, and featherweight cashmere matte foundation.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-03",
    title: "Vogue India: Kinetic Dawn",
    category: "editorial",
    aspectRatio: "16:10",
    frameStyle: "organic-diagonal",
    client: "Vogue India Beauty",
    campaign: "Autumn Equinox Haute Couture",
    finish: "Ultra Glazed High-Gloss",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    description:
      "Glassy skin high-shine reflex paired with sharp graphic liner and organic flushed cheek tint inspired by dawn sunlight.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-04",
    title: "Monochrome Sclera & Gold",
    category: "skin",
    aspectRatio: "4:5",
    frameStyle: "arch",
    client: "Tanya Verma",
    campaign: "Atelier Portrait Series",
    finish: "Warm Amber Glow",
    image:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
    description:
      "Emphasis on pure skin texture, gilded foil tear-duct highlights, and tailored brushed-up organic brows.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-05",
    title: "The Parisian Atelier Shoot",
    category: "editorial",
    aspectRatio: "3:4",
    frameStyle: "arch",
    client: "Maison de L'Ombre",
    campaign: "Paris Fashion Week S/S",
    finish: "Flawless Natural Satin",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    description:
      "Editorial runway symmetry. Architectural bone definition, tinted gloss lips, and refined monochromatic warmth.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-06",
    title: "Terracotta Sunset Horizon",
    category: "skin",
    aspectRatio: "4:5",
    frameStyle: "soft-corner",
    client: "Rhea Batra",
    campaign: "Sunset Sangeet Celebration",
    finish: "Radiant Sun-Kissed Micro-Pearl",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=80",
    description:
      "Terracotta cream blush layered with golden pearl pigments, designed to capture flickering candle and stage lighting seamlessly.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-07",
    title: "Heirloom Kundan Bridal",
    category: "bridal",
    aspectRatio: "3:4",
    frameStyle: "arch",
    client: "Pooja Chawla",
    campaign: "Grand Mumbai Ballroom",
    finish: "Translucent Porcelain Glow",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
    description:
      "Regal classicism. Deep kohl eye definition with soft smoke blending, velvet crimson lips, and crystal clear complexion balance.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-08",
    title: "Crimson Couture Lip Focus",
    category: "skin",
    aspectRatio: "16:10",
    frameStyle: "organic-diagonal",
    client: "Elle India",
    campaign: "The Modern Muse Cover",
    finish: "Precision Matte Scarlet",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
    description:
      "Razor-sharp blurred lip contour in bespoke crimson, balanced with ultra-clean bare eyelid planes and glass skin finish.",
    blurDataURL: DEFAULT_BLUR,
  },
  {
    id: "look-09",
    title: "Lakmé Nocturne Runway",
    category: "editorial",
    aspectRatio: "4:5",
    frameStyle: "soft-corner",
    client: "Lakmé Fashion Week",
    campaign: "Winter Haute Couture Finale",
    finish: "Sculpted Ethereal Bronze",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85",
    beforeImage:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=80",
    description:
      "High-drama runway contouring that catches spot illumination without flashback. Featherlight false lashes and metallic accents.",
    blurDataURL: DEFAULT_BLUR,
  },
];
