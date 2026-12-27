import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.flawlessbaliproposal.com"),
  title: {
    default: "Bali Marriage Proposal Planner | Flawless Proposal Bali",
    template: "%s | Flawless Proposal Bali",
  },
  description:
    "Plan a beach, cliff, villa or waterfall proposal in Bali with Abeng and Nalita. Explore real proposals and book a free 30-minute online consultation.",
  keywords: [
    "Bali proposal planner",
    "marriage proposal Bali",
    "surprise proposal Bali",
    "Bali wedding planner",
    "destination wedding Bali",
    "beach proposal Bali",
    "Uluwatu cliff proposal",
    "romantic proposal Bali",
    "luxury proposal Bali",
    "Bali engagement planner",
  ],
  authors: [{ name: "Flawless Proposal Bali" }],
  creator: "Flawless Proposal Bali",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.flawlessbaliproposal.com",
    siteName: "Flawless Proposal Bali",
    title: "Bali Marriage Proposal Planner | Flawless Proposal Bali",
    description:
      "Plan a beach, cliff, villa or waterfall proposal in Bali with Abeng and Nalita. Explore real proposals and book a free 30-minute online consultation.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Flawless Proposal Bali - Romantic Proposal Setups in Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bali Marriage Proposal Planner | Flawless Proposal Bali",
    description:
      "Plan a beach, cliff, villa or waterfall proposal in Bali. Book a free consultation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com",
  },
};

function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Flawless Proposal Bali",
    description:
      "Bali-based marriage proposal and wedding planning company specializing in surprise engagements, romantic dinners, beach proposals, private villa proposals, waterfall proposals and destination celebrations.",
    url: "https://www.flawlessbaliproposal.com",
    telephone: "+6285829335272",
    email: "flawlessaffairs6@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kerobokan Kaja",
      addressLocality: "Kuta Utara",
      addressRegion: "Bali",
      postalCode: "80361",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -8.6478,
      longitude: 115.1685,
    },
    areaServed: {
      "@type": "Place",
      name: "Bali, Indonesia",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "120",
      bestRating: "5",
      worstRating: "1",
    },
    priceRange: "$$",
    image: "https://www.flawlessbaliproposal.com/images/og-image.jpg",
    sameAs: [
      "https://www.instagram.com/flawless_proposalbali",
      "https://www.tiktok.com/@flawlessproposalbali",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Proposal & Wedding Planning Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Beach Proposal Planning",
            description: "Romantic beach proposal setups in Bali",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cliff Proposal Planning",
            description: "Dramatic clifftop proposal setups in Uluwatu",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Villa Proposal Planning",
            description: "Private villa proposal decorations and styling",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Destination Wedding Planning",
            description: "Full-service destination wedding coordination in Bali",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}
    >
      <head>
        <OrganizationSchema />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
