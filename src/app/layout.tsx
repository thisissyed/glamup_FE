import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5EFE6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://Rumsharaoatelier.com"),
  title: {
    default: "lampup wit Rumsha | Haute Couture Beauty & Editorial Artistry",
    template: "%s | lampup wit Rumsha",
  },
  description:
    "Haute couture bridal artistry, editorial runways, and private masterclasses by Rumsha Rao. Celebrating organic radiance, bone structure, and bespoke beauty.",
  keywords: [
    "lampup wit Rumsha",
    "couture bridal makeup",
    "editorial makeup artist",
    "luxury beauty atelier",
    "destination wedding makeup artist",
    "high fashion makeup artist Mumbai Paris",
    "quiet luxury makeup",
  ],
  authors: [{ name: "Rumsha Rao", url: "https://Rumsharaoatelier.com" }],
  creator: "Rumsha Rao",
  publisher: "lampup wit Rumsha",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://Rumsharaoatelier.com",
    title: "lampup wit Rumsha | Haute Couture Beauty & Editorial Artistry",
    description:
      "Haute couture bridal artistry, editorial runways, and private masterclasses celebrating organic radiance.",
    siteName: "lampup wit Rumsha",
  },
  twitter: {
    card: "summary_large_image",
    title: "lampup wit Rumsha | Haute Couture Artistry",
    description:
      "Haute couture bridal artistry, editorial runways, and private masterclasses celebrating organic radiance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="antialiased min-h-screen bg-[var(--color-alabaster)] text-[var(--color-maroon)] selection:bg-[var(--color-sand)] selection:text-[var(--color-maroon)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
