import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Uluwatu Cliff Proposals in Bali",
  description:
    "Explore cliffside proposals in Uluwatu. Compare private venue access, sunset timing, flower arrangements and discreet photography options.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/uluwatu-cliff-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/uluwatu-cliff-proposal",
    images: [{ url: "/images/og-site-cliff.jpg", width: 1200, height: 630, alt: "Clifftop proposal in Uluwatu Bali with flowers and ocean view" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Cliff Proposals in Uluwatu"
      subtitle="Proposal Packages"
      description="Dramatic ocean panoramas from Bali's most iconic clifftops. Private terraces, infinity views, and that unforgettable moment above the clouds with nothing but sky and sea."
      heroImage="/images/proposals/site-cliff.jpg"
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
    />
  );
}
