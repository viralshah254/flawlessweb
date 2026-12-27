import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Nusa Dua Proposal Planner",
  description:
    "Plan a luxury marriage proposal in Nusa Dua, Bali. Private resort beaches, water blow cliffs, and five-star dining — coordinated by our local team.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/nusa-dua-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/nusa-dua-proposal",
    images: [{ url: "/images/og-site-beach.jpg", width: 1200, height: 630, alt: "Marriage proposal setup in Nusa Dua Bali" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Proposals in Nusa Dua"
      subtitle="Nusa Dua, Bali"
      description="Nusa Dua is Bali's most exclusive resort area — pristine white sand beaches, calm turquoise waters, and world-class five-star hotels. It is the perfect setting for a polished, luxury proposal with guaranteed privacy and impeccable service."
      heroImage="/images/proposals/site-beach.jpg"
      features={[
        { title: "Private Resort Beaches", description: "Nusa Dua's resort beaches are gated and maintained. We coordinate with hotels for private sections with sunset views." },
        { title: "Water Blow Cliffs", description: "The dramatic limestone cliffs at Water Blow are one of Bali's most spectacular natural features — crashing waves and ocean spray." },
        { title: "Five-Star Dining", description: "Private dinner proposals at The Mulia, St. Regis, or Sofitel — Michelin-quality dining with beachfront candlelight." },
        { title: "Calm Waters", description: "Unlike Bali's west coast, Nusa Dua's east-facing beaches have calm, crystal-clear water — perfect for sunrise proposals." },
        { title: "Resort Coordination", description: "We work directly with your hotel's concierge and events team to plan villa surprises, garden setups, and pool decorations." },
        { title: "Golf Course Proposals", description: "Nusa Dua has championship golf courses with ocean views. We can stage a surprise at the 18th green or the clubhouse terrace." },
      ]}
      locations={["Geger Beach", "Water Blow", "BTDC Complex", "Tanjung Benoa", "Sawangan"]}
      includes={[
        "Location scouting in the Nusa Dua area",
        "Premium floral styling & luxury decor",
        "Candles, lanterns & LED lighting",
        "Professional photographer (1–1.5 hours)",
        "Dedicated proposal coordinator",
        "Hotel & resort liaison",
        "Setup & complete cleanup",
        "Weather & backup planning",
      ]}
    />
  );
}
