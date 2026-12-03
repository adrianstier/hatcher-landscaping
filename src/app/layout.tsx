import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/navbar";
import { company } from "@/lib/data";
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
  metadataBase: new URL(company.social.website),
  icons: { icon: "/images/homepage_0.png" },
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
    images: [
      {
        url: "/images/isabella-lane-completed-1.jpg",
        alt: "Hatcher landscape construction project",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              "@id": `${company.social.website}/#business`,
              name: company.name.display,
              url: company.social.website,
              telephone: company.contact.phone,
              email: company.contact.email,
              areaServed: company.serviceAreas,
              image: `${company.social.website}/images/isabella-lane-completed-1.jpg`,
              sameAs: [
                company.social.instagram.url,
                company.social.linkedin.url,
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Footer />
      </body>
    </html>
  );
}
