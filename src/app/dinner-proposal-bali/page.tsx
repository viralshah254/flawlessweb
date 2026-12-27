import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Romantic Dinner Proposal in Bali",
  description: "An intimate candlelit dinner under the stars. We coordinate the table, chef, and hidden photographer for the perfect moment.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/dinner-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/dinner-proposal-bali",
    images: [{ url: "/images/og-site-dinner.jpg", width: 1200, height: 630, alt: "Romantic dinner proposal in Bali with neon sign" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Romantic Dinner Proposals"
      subtitle="Dining Experiences"
      description="An intimate candlelit dinner under the Bali stars. Our team decorates the table, coordinates with the chef, and signals your photographer at the perfect moment."
      heroImage="/images/proposals/site-dinner.jpg"
      features={[
        { title: "Private Dining Venues", description: "Handpicked restaurants with private tables overlooking the ocean, rice fields, or jungle." },
        { title: "Chef Coordination", description: "We brief the chef so the proposal moment happens between courses, not during the main." },
        { title: "Candlelight Ambiance", description: "Your table glows with candles, fairy lights, and florals. The ambiance does half the work." },
        { title: "Natural Excuse", description: "A dinner reservation is the perfect cover story. Your partner won't suspect a thing." },
        { title: "Hidden Photographer", description: "Positioned at a nearby table or discreet vantage point, capturing the genuine surprise." },
        { title: "Post-Proposal Celebration", description: "The restaurant can prepare a special dessert, champagne, or even a private area for celebration." },
      ]}
      locations={["Jimbaran", "Seminyak", "Ubud", "Canggu", "Uluwatu"]}
      includes={[
        "Private dining venue booking",
        "Table decoration & floral centrepiece",
        "Candle & fairy light ambiance",
        "4-course dinner for two",
        "Professional photographer (45 min)",
        "Proposal coordinator",
        "Chef coordination for timing",
        "Champagne toast",
      ]}
    />
  );
}
