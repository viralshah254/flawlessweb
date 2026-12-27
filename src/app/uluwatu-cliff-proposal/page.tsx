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
      faqs={[
        { q: "How private are the cliff venues?", a: "Our clifftop venues are exclusively booked for your proposal — no other guests, no tourists. These are private terraces and gardens on the cliff edge, not public viewpoints. You will have the entire space to yourselves." },
        { q: "How far is Uluwatu from Seminyak?", a: "Uluwatu is approximately 45–60 minutes from Seminyak by car, depending on traffic. We coordinate transport and timing so you arrive relaxed and right on schedule for sunset." },
        { q: "What time is sunset in Uluwatu?", a: "Sunset in Bali is between 5:45 PM and 6:30 PM year-round. We track the exact angles seasonally because the cliff faces south-west — golden hour light hits the venue differently each month." },
        { q: "Can we have dinner after the proposal?", a: "Yes. Many of our cliff venues offer private dining with ocean views. We can arrange a multi-course dinner with a Balinese chef, champagne, and candlelight — all set up during the proposal itself." },
        { q: "Is it safe on the cliffs?", a: "Absolutely. Our venues have proper barriers, lighting, and maintained pathways. We have been coordinating proposals at these locations for over 5 years and prioritise safety in every setup." },
        { q: "Can you include drone footage?", a: "Yes. The cliff setting is spectacular from above — the Indian Ocean, the dramatic drop, and your intimate moment. Our drone operators are licensed and experienced with these specific locations." },
      ]}
    />
  );
}
