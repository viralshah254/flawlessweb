import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Custom Luxury Proposal in Bali",
  description: "Fireworks, helicopters, traditional ceremonies — if you can dream it, we build it. Bespoke proposal planning for extraordinary moments.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/custom-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/custom-proposal-bali",
    images: [{ url: "/images/og-site-custom.jpg", width: 1200, height: 630, alt: "Custom luxury proposal at Uluwatu temple in Bali" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Bespoke Proposals"
      subtitle="Luxury Experiences"
      description="Fireworks over the ocean? A helicopter surprise? A proposal during a traditional Balinese ceremony? If you can dream it, we can make it happen."
      heroImage="/images/proposals/site-villa.jpg"
      features={[
        { title: "Unlimited Creativity", description: "No package constraints. We design a one-of-a-kind experience from scratch, tailored to your story." },
        { title: "Any Location in Bali", description: "Mountain tops, private islands, temples at dawn — we have access to places most planners don't." },
        { title: "Special Effects", description: "Fireworks, sky lanterns, custom neon signs, live musicians — whatever makes your moment extraordinary." },
        { title: "Full Production Team", description: "Photographer, videographer, drone operator, stylist — a dedicated team for your bespoke experience." },
        { title: "Multi-Day Experiences", description: "Build the proposal into a full Bali adventure — the ultimate surprise within a dream holiday." },
        { title: "VIP Coordination", description: "Private drivers, security, helicopter transfers, luxury dining — every element handled." },
      ]}
      locations={["Anywhere in Bali", "Private islands", "Mountain tops", "Temples"]}
      includes={[
        "Unlimited creative consultation",
        "Custom location sourcing & scouting",
        "Bespoke styling & design",
        "Full photographer & videographer team",
        "Dedicated senior coordinator",
        "Transport & logistics",
        "Special requests & effects",
        "Full setup & cleanup",
      ]}
      faqs={[
        { q: "What counts as a custom proposal?", a: "Anything beyond our standard packages. Helicopter arrivals, private island takeovers, underwater proposals with scuba gear, mountaintop sunrise setups, flash mobs, skywriting — if you can dream it, we have probably already done something similar." },
        { q: "How far in advance should I contact you for a custom proposal?", a: "The more complex the concept, the more lead time we need. For elaborate setups involving permits, special venues, or coordinating multiple vendors, we recommend at least 4–6 weeks. That said, we have pulled off surprise custom proposals in under a week." },
        { q: "Can you help if I do not have a specific idea yet?", a: "Absolutely. Many clients come to us saying they just want something unforgettable. We start with a conversation about your partner — their personality, your story together, what matters to them — and build a concept from there." },
        { q: "What about permits and logistics?", a: "We handle everything. Whether it is securing permission to use a temple courtyard, booking a helicopter landing pad, or arranging boat transfers to a private island, our team manages all permits, transport, and vendor coordination." },
        { q: "Can you coordinate with a ring delivery?", a: "Yes. If you are shipping a ring to Bali, we can receive it securely and keep it safe until the day. We have handled customs clearance guidance, hotel concierge coordination, and even same-day jeweller visits for resizing." },
        { q: "Do you offer multi-day proposal experiences?", a: "Yes. Some clients plan an entire Bali trip building up to the proposal — a romantic dinner on day one, an adventure tour on day two, and the proposal on day three. We design the full itinerary so every moment leads naturally to the big question." },
      ]}
    />
  );
}
