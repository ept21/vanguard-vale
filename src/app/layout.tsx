import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google"; // Corrected font import
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Vanguard & Vale | Premier UK Real Estate Consultancy",
    template: "%s | Vanguard & Vale",
  },
  description: "High-definition heritage real estate consultancy serving Mayfair, Chelsea, and the Home Counties. Specializing in off-market acquisitions and portfolio management.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Vanguard & Vale",
    "image": "https://vanguardvale.com/og-image.jpg",
    "description": "Premier UK real estate consultancy for Mayfair and the Home Counties.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 8 Berkeley Square",
      "addressLocality": "London",
      "postalCode": "W1J 6XL",
      "addressCountry": "UK"
    },
    "priceRange": "££££"
  };

  return (
    <html lang="en" className={cn(cormorant.variable, geistSans.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-ebony text-paper selection:bg-gold/30">
        <Header />
        <main className="min-h-screen pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

