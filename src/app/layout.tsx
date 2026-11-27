import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://glamupwithrumsha.com"),
  title: {
    default: "Glamup With Rumsha | Luxury On-Location Makeup Artistry",
    template: "%s | Glamup With Rumsha",
  },
  description:
    "Exclusive on-location luxury bridal, engagement, and editorial makeup artistry by Rumsha. We travel directly to your hotel suite, venue, or home.",
  keywords: [
    "traveling makeup artist",
    "bridal makeup artist",
    "on-location makeup",
    "wedding makeup artist Delhi NCR",
    "destination wedding makeup",
    "luxury bridal glam",
    "engagement makeup",
    "editorial makeup artist",
  ],
  authors: [{ name: "Rumsha", url: "https://glamupwithrumsha.com" }],
  creator: "Rumsha",
  publisher: "Glamup With Rumsha",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://glamupwithrumsha.com",
    title: "Glamup With Rumsha | Luxury On-Location Makeup Artistry",
    description:
      "Exclusive on-location luxury bridal and editorial makeup artistry. Bringing bespoke beauty experiences directly to your wedding venue.",
    siteName: "Glamup With Rumsha",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glamup With Rumsha | Luxury Makeup Artistry",
    description:
      "Independent luxury bridal and editorial makeup artist traveling to your venue.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#25201F]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
