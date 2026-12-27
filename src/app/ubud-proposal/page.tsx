import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Ubud Proposal Planner",
  description:
    "Plan a romantic marriage proposal in Ubud, Bali. Rice terrace setups, waterfall surprises, and jungle retreats — planned by our local Bali team.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/ubud-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/ubud-proposal",
    images: [{ url: "/images/og-site-jungle.jpg", width: 1200, height: 630, alt: "Marriage proposal setup in Ubud Bali jungle" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Proposals in Ubud"
      subtitle="Ubud, Bali"
      description="Ubud is Bali's cultural heart — terraced rice fields, hidden waterfalls, and lush jungle valleys that feel like another world. We plan proposals at Tegallalang, private river-valley villas, and secret waterfall locations throughout the Ubud area."
      heroImage="/images/proposals/site-jungle.jpg"
      features={[
        { title: "Tegallalang Rice Terraces", description: "Iconic cascading rice paddies. We arrange private access and styling at sunrise or sunset, away from the tourist walkways." },
        { title: "Waterfall Proposals", description: "Ubud has dozens of waterfalls. We know the hidden ones — no crowds, easy access, and stunning natural backdrops for your moment." },
        { title: "Jungle Villa Setups", description: "Many Ubud villas have infinity pools overlooking the Ayung River valley. We transform them while you're on a day trip." },
        { title: "River Valley Dining", description: "Private dinner setups along the Ayung or Campuhan rivers — candles, tropical flowers, and a private chef under the stars." },
        { title: "Cultural Experiences", description: "Combine your proposal with a Balinese blessing, temple visit, or traditional dance performance for a truly unique moment." },
        { title: "Full-Day Adventures", description: "Jungle trekking, rice field cycling, waterfall swimming, then the surprise proposal at golden hour. The ultimate Bali day." },
      ]}
      locations={["Tegallalang", "Campuhan Ridge", "Ayung River Valley", "Tirta Empul", "Kintamani"]}
      includes={[
        "Location scouting in the Ubud area",
        "Tropical floral styling & jungle decor",
        "Candles, lanterns & pathway lighting",
        "Professional photographer (1.5–2 hours)",
        "Adventure guide & coordinator",
        "Transport from your Ubud accommodation",
        "Setup & complete cleanup",
        "Rain contingency planning",
      ]}
    />
  );
}
