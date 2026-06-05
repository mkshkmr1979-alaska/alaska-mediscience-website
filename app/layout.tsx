import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import GoogleAnalytics from "@/components/GoogleAnalytics";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alaskamediscience.com"),

  title:
    "Alaska Mediscience | Pharmaceutical Exporter & Contract Manufacturing Company",

  description:
    "WHO GMP, EU GMP and PIC/S GMP compliant pharmaceutical exporter from India. Exporting tablets, capsules, syrups, injectables and nutraceuticals to Africa, CIS, Middle East, LATAM and Southeast Asia.",

  keywords: [
    "pharmaceutical exporter india",
    "pharma exporter india",
    "WHO GMP manufacturer",
    "EU GMP pharmaceutical company",
    "PIC/S GMP manufacturer",
    "contract manufacturing pharma",
    "private label pharmaceuticals",
    "tablet manufacturer india",
    "capsule manufacturer india",
    "injectable manufacturer india",
    "nutraceutical manufacturer india",
    "pharmaceutical exports africa",
    "pharmaceutical exports middle east",
    "pharmaceutical exports latam",
  ],

  authors: [
    {
      name: "Alaska Mediscience Private Limited",
    },
  ],

  creator: "Alaska Mediscience Private Limited",

  openGraph: {
    title:
      "Alaska Mediscience | Pharmaceutical Exporter & Contract Manufacturing Company",

    description:
      "WHO GMP, EU GMP and PIC/S GMP compliant pharmaceutical exporter serving Africa, CIS, Middle East, LATAM and Southeast Asia.",

    url: "https://www.alaskamediscience.com",

    siteName: "Alaska Mediscience",

    locale: "en_US",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">

        {/* Google Analytics */}
        <GoogleAnalytics />

        {/* Global Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global WhatsApp Button */}
        <WhatsAppButton />

      </body>
    </html>
  );
}