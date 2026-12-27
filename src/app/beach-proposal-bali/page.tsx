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
      faqs={[
        { q: "What is the best time of day for a beach proposal in Bali?", a: "Sunset is the most popular — typically between 5:30 and 6:30 PM depending on the season. We track sunset angles year-round to position your setup at the most dramatic moment. Sunrise proposals at 6 AM are also beautiful and much more private." },
        { q: "What happens if it rains on the day?", a: "Bali has a tropical climate, and brief showers are common. We monitor weather closely and have covered backup locations ready. If conditions are truly unsuitable, we reschedule at no extra cost — usually just a day or two." },
        { q: "Can other people see us on the beach?", a: "We choose timing and positioning carefully to minimise passersby. Some beaches like Melasti offer near-total privacy. For popular beaches like Seminyak, we use early morning or strategic positioning away from the main walkways." },
        { q: "How far in advance should I book?", a: "We recommend at least 2–3 weeks, though we have arranged proposals with as little as 48 hours notice. Peak season (June–September and December) books up faster, so earlier is better." },
        { q: "Is the photographer really hidden?", a: "Yes. Our photographers arrive before you and position themselves at a natural vantage point — behind a rock, at a nearby café, or dressed as a tourist. Your partner genuinely will not know they are there until after the proposal." },
        { q: "How long does the setup take?", a: "Our team arrives 1.5–2 hours before your scheduled time to build the full installation. You will not see any of the preparation. We coordinate a cover story with you so your partner suspects nothing." },
      ]}
    />
  );
}
