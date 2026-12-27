import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Beach Proposals & Sunset Setups",
  description:
    "Compare sunrise and sunset beach proposals in Bali. See how beach access, passersby and the photographer's position can change your plans.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/beach-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/beach-proposal-bali",
    images: [{ url: "/images/og-site-beach.jpg", width: 1200, height: 630, alt: "Beach proposal setup in Bali with floral arch and candles at sunset" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Beach Proposals in Bali"
      subtitle="Proposal Packages"
      description="Golden sand beneath your feet, the Indian Ocean as your backdrop. Our beach proposal setups are designed for the magic of sunrise or sunset — the moment when Bali's coastline turns to gold."
      heroImage="/images/proposals/site-beach.jpg"
      features={[
        { title: "Sunset Timing", description: "We track sunset angles throughout the year to position your setup at the most dramatic moment." },
        { title: "Floral Arch Design", description: "Tropical flowers, pampas grass, and dried florals styled into an arch framing the ocean." },
        { title: "Candlelit Pathway", description: "50+ candles and lanterns creating a rose petal-lined pathway to the proposal spot." },
        { title: "Secret Photography", description: "Your photographer is positioned discreetly before you arrive, capturing every genuine reaction." },
        { title: "Privacy Planning", description: "We choose timing and positioning to minimise passersby and maximise your private moment." },
        { title: "Celebration Setup", description: "Champagne, a private dinner, or a bonfire — celebrate right on the beach after they say yes." },
      ]}
      locations={["Seminyak", "Melasti", "Sanur", "Jimbaran", "Nusa Dua"]}
      includes={[
        "Beach location scouting & booking",
        "Floral styling — roses, tropical flowers, pampas grass",
        "50+ candles, lanterns & LED lights",
        "Rose petal pathway",
        "Professional photographer (1 hour)",
        "Dedicated proposal coordinator",
        "Full setup & cleanup",
        "Weather contingency planning",
      ]}
    />
  );
}
