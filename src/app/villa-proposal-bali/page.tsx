import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Private Villa Proposal in Bali",
  description: "Transform your Bali villa into a romantic paradise. We style your space with flowers, candles, and dinner while you're out exploring.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/villa-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/villa-proposal-bali",
    images: [{ url: "/images/og-site-villa.jpg", width: 1200, height: 630, alt: "Private villa proposal in Bali with flowers and neon sign" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Private Villa Proposals"
      subtitle="Proposal Packages"
      description="Return to your villa and find it transformed into a romantic paradise. We style your space with flowers, candles, and a private dinner setup while you're out exploring Bali."
      heroImage="/images/proposals/site-villa.jpg"
      features={[
        { title: "Complete Privacy", description: "No venue fees, no strangers — just the two of you in your own villa surrounded by romance." },
        { title: "Surprise Setup", description: "We coordinate with your villa staff to transform the space while you're on a planned outing." },
        { title: "Full Villa Styling", description: "Bedroom, pool area, and dining table decorated with flowers, candles, and floating petals." },
        { title: "Private Chef Dinner", description: "A multi-course dinner prepared in your villa, timed to begin right after the proposal." },
        { title: "Indoor/Outdoor Design", description: "Pool petals, garden pathways, terrace candles — we use every corner of your villa." },
        { title: "No Rush", description: "Unlike venue proposals, there's no time pressure. Enjoy the entire evening at your own pace." },
      ]}
      locations={["Any villa in Bali", "Seminyak", "Canggu", "Ubud", "Uluwatu"]}
      includes={[
        "Villa decoration design & mood board",
        "Full floral styling (bedroom, pool, terrace)",
        "Candle pathway to proposal spot",
        "Professional photographer (1 hour)",
        "Proposal coordinator on-site",
        "Private dinner for two",
        "Champagne & celebration setup",
        "Complete cleanup",
      ]}
    />
  );
}
