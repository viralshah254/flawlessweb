import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Waterfall Marriage Proposal | Flawless Proposal Bali",
  description: "Propose surrounded by lush jungle and cascading water. The most magical, hidden-gem waterfall locations in Bali.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/waterfall-proposal-bali" },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Waterfall Proposals"
      subtitle="Adventure Proposals"
      description="Surrounded by lush jungle and cascading water. The most magical, hidden-gem locations in Bali for an adventure proposal your partner will never see coming."
      heroImage="https://images.unsplash.com/photo-1512757776214-26d36777b513?w=1920&q=80"
      features={[
        { title: "Secret Locations", description: "We know waterfalls tourists don't. Secluded, stunning, and perfect for a private moment." },
        { title: "Jungle Styling", description: "Tropical flowers, natural greenery, and romantic touches that feel like they belong in paradise." },
        { title: "Adventure Guide", description: "Our team guides you to the spot, ensures safety, and coordinates the photographer's position." },
        { title: "Natural Backdrop", description: "Nothing competes with the drama of a waterfall — no decorations needed to make it extraordinary." },
        { title: "Full-Day Experience", description: "We can build the proposal into a full day — rice terraces, jungle trek, then the big surprise." },
        { title: "Rain Plan", description: "Waterfalls are in the jungle. We have covered backup locations and monitor weather closely." },
      ]}
      locations={["Ubud", "Munduk", "Sekumpul", "Gitgit", "Tegenungan"]}
      includes={[
        "Secret waterfall location access",
        "Tropical floral arrangement",
        "Jungle pathway styling",
        "Professional photographer (2 hours)",
        "Adventure guide & coordinator",
        "Transport to location",
        "Champagne & celebration setup",
        "Rain contingency plan",
      ]}
      price="IDR 9,000,000"
      priceNote="~USD $565 · Transport included"
    />
  );
}
