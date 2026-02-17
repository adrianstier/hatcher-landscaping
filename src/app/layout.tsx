import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hatcher Landscape Construction — Santa Barbara",
    template: "%s | Hatcher Landscape Construction",
  },
  description:
    "Veteran-owned landscape construction serving Santa Barbara, Montecito, Carpinteria, Goleta, and Santa Ynez Valley. Over 20 years creating sustainable, water-wise outdoor living spaces.",
  keywords: [
    "landscape construction",
    "Santa Barbara landscaping",
    "Montecito landscaping",
    "hardscape",
    "outdoor lighting",
    "water-wise landscaping",
    "veteran owned",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Hatcher Landscape Construction",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
