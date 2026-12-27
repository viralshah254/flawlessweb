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
      faqs={[
        { q: "Can you decorate any villa in Bali?", a: "Yes. We work with hundreds of villas across Bali — from Seminyak pool villas to Ubud jungle retreats. If you have already booked a villa, we coordinate directly with management. If not, we can recommend the perfect venue for your vision." },
        { q: "Will my partner see the setup being arranged?", a: "No. We plan a cover story with you — a spa visit, a day tour, or a simple walk — to get your partner out of the villa while our team transforms the space. Setup typically takes 2–3 hours." },
        { q: "What areas of the villa do you decorate?", a: "It depends on your package and the villa layout. Common setups include the pool area with floating flowers and candles, the terrace or gazebo with an arch and fairy lights, the bedroom for a post-proposal celebration, or a rooftop dinner setup." },
        { q: "Do you coordinate with the villa staff?", a: "Yes. We contact the villa management in advance, explain the proposal plan, and coordinate access, timing, and any additional services like a private chef or champagne delivery. Many villas are excited to help." },
        { q: "What about pool villas specifically?", a: "Pool proposals are stunning — floating flowers, candles lining the edges, and a floral arch reflected in the water. We use battery-powered LED candles for safety near water and floating trays for champagne. The pool area photographs beautifully at twilight." },
        { q: "Can we add a private chef dinner?", a: "Absolutely. We arrange a personal Balinese chef to prepare a multi-course dinner at your villa — Indonesian or Western cuisine. The chef arrives discreetly and serves dinner while you celebrate." },
      ]}
    />
  );
}
