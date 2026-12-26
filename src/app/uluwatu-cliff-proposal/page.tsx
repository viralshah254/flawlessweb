import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Uluwatu Cliff Proposals in Bali | Flawless Proposal Bali",
  description:
    "Explore cliffside proposals in Uluwatu. Compare private venue access, sunset timing, flower arrangements and discreet photography options.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/uluwatu-cliff-proposal" },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Cliff Proposals in Uluwatu"
      subtitle="Proposal Packages"
      description="Dramatic ocean panoramas from Bali's most iconic clifftops. Private terraces, infinity views, and that unforgettable moment above the clouds with nothing but sky and sea."
      heroImage="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&q=80"
      features={[
        { title: "Private Cliff Venues", description: "Exclusive access to Bali's most stunning clifftop terraces — no crowds, no interruptions." },
        { title: "Infinity Ocean Views", description: "180-degree panoramas of the Indian Ocean, perfect for golden hour and that magical blue hour." },
        { title: "Premium Floral Arch", description: "Full-height arch with tropical blooms, pampas grass, and trailing florals framing the view." },
        { title: "Drone Photography", description: "Aerial footage capturing the dramatic scale of the cliff setting and your intimate moment." },
        { title: "Sunset Coordination", description: "We time everything so you arrive at the venue as the sky turns to fire — maximum impact." },
        { title: "Post-Proposal Dinner", description: "Many clifftop venues offer private dining — celebrate with champagne and a Balinese feast." },
      ]}
      locations={["Uluwatu", "Balangan", "Gunung Payung", "Nusa Dua Cliffs"]}
      includes={[
        "Private clifftop venue booking",
        "Premium floral arch & styling",
        "100+ candles & LED lights",
        "Pampas grass & tropical arrangement",
        "Professional photographer (1.5 hours)",
        "Dedicated proposal coordinator",
        "Champagne toast",
        "Sunset timing coordination",
        "Full setup & cleanup",
      ]}
      price="IDR 8,500,000"
      priceNote="~USD $535 · Our most popular package"
    />
  );
}
