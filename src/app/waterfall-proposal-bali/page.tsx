import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Waterfall Marriage Proposal",
  description: "Propose surrounded by lush jungle and cascading water. The most magical, hidden-gem waterfall locations in Bali.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/waterfall-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/waterfall-proposal-bali",
    images: [{ url: "/images/og-site-jungle.jpg", width: 1200, height: 630, alt: "Waterfall proposal in Bali jungle" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Waterfall Proposals"
      subtitle="Adventure Proposals"
      description="Surrounded by lush jungle and cascading water. The most magical, hidden-gem locations in Bali for an adventure proposal your partner will never see coming."
      heroImage="/images/proposals/site-jungle.jpg"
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
      faqs={[
        { q: "Which waterfall is best for a proposal?", a: "It depends on the experience you want. Tegenungan is the most accessible — only a short walk from the car park. Sekumpul is the most dramatic and secluded but requires a 20-minute jungle trek. We will match the waterfall to your partner's comfort level and the vibe you are after." },
        { q: "Will other tourists be there?", a: "We schedule proposals at off-peak hours — typically early morning before tourist groups arrive, or late afternoon when most have left. At remote waterfalls like Munduk or Sekumpul, you will often have the entire site to yourselves." },
        { q: "What do we wear for a waterfall proposal?", a: "Light, comfortable clothing works best. Closed-toe shoes or sandals with grip for the approach walk. We advise against white or very formal outfits since there can be light spray. Our photographer will advise on what photographs best in a jungle setting." },
        { q: "How long is the walk to the waterfall?", a: "It varies by location. Tegenungan is a 5-minute paved walk. Sekumpul requires about 20 minutes through the jungle, some of it on steps. We provide a full briefing on the route and an adventure guide who carries the setup supplies ahead of you." },
        { q: "What happens if it rains?", a: "Rain is part of Bali's tropical charm, and waterfalls actually look more spectacular after rain. Brief showers pass quickly. We have covered rest points along the trail and backup timing. If heavy rain makes the trail unsafe, we reschedule at no cost." },
        { q: "Can we do a waterfall and dinner on the same day?", a: "Absolutely. A morning waterfall proposal followed by a romantic dinner in Ubud is one of our most popular combinations. We coordinate the entire day — transport, timing, wardrobe change, everything." },
      ]}
    />
  );
}
