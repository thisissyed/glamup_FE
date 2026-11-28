export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  occasion: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Rumsha transformed my wedding morning into a sanctuary of calm. My skin looked impossibly radiant—not like makeup sitting on skin, but like light radiating from within. Even through tears and 14 hours of celebration, not a single lash moved.",
    author: "Radhika Mehra",
    role: "Bride",
    location: "Taj Lake Palace, Udaipur",
    occasion: "Heritage Royal Wedding",
  },
  {
    quote:
      "On high-fashion sets where every pore is magnified in 8K resolution, Rumsha's understanding of natural bone architecture and skin light reflection is unparalleled in Indian fashion today.",
    author: "Zoya Akhtar",
    role: "Creative Director",
    location: "Vogue India Beauty Spread",
    occasion: "Autumn Haute Couture Editorial",
  },
  {
    quote:
      "From our preliminary skin diagnostic to the final touch-up kit handed to my bridesmaid, Rumsha's atelier standard is world-class. It wasn't just makeup; it was an elevated art experience.",
    author: "Ananya Singhania",
    role: "Bride & Architect",
    location: "Bespoke Pavilion, Mumbai",
    occasion: "Modern Minimalist Nuptials",
  },
];

export const STUDIO_METRICS = [
  { value: "12", label: "Years of High Artistry" },
  { value: "400+", label: "Celebrated Brides" },
  { value: "60+", label: "Vogue & Elle Features" },
  { value: "9", label: "Global Fashion Capitals" },
];
