import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Seminyak Proposal Planner",
  description:
    "Plan a surprise marriage proposal in Seminyak, Bali. Beach sunsets, private villa setups, and rooftop dinners — all coordinated by our local team.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/seminyak-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/seminyak-proposal",
    images: [{ url: "/images/og-site-beach.jpg", width: 1200, height: 630, alt: "Marriage proposal setup on Seminyak beach at sunset" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Proposals in Seminyak"
      subtitle="Seminyak, Bali"
      description="Seminyak is Bali's most popular area for couples — stylish beach clubs, world-class dining, and long golden-sand beaches that catch Bali's best sunsets. We plan proposals at Batu Belig, Double Six, and private villa estates throughout the Seminyak area."
      heroImage="/images/proposals/site-beach.jpg"
      features={[
        { title: "Batu Belig Beach", description: "Wide, quiet sand with spectacular sunsets. Less crowded than Double Six, with space for a private setup away from beach vendors." },
        { title: "Double Six Beach", description: "Iconic Seminyak sunset spot. We time your proposal for golden hour when the sky turns orange and the crowds thin out." },
        { title: "Private Villa Setups", description: "Seminyak has some of Bali's finest private villas. We transform your villa while you're at dinner or exploring the area." },
        { title: "Rooftop & Restaurant", description: "Candlelit dinner proposals at Seminyak's top restaurants — Ku De Ta, Sarong, or a private rooftop with ocean views." },
        { title: "Easy Access from Hotels", description: "Most Seminyak hotels are 5–15 minutes from our beach and villa proposal locations. No long drives needed." },
        { title: "Post-Proposal Celebrations", description: "Celebrate at a beach club, champagne dinner, or private pool party — Seminyak has the best nightlife in Bali." },
      ]}
      locations={["Batu Belig Beach", "Double Six Beach", "Petitenget", "Oberoi", "Kerobokan"]}
      includes={[
        "Location scouting in the Seminyak area",
        "Full floral styling & romantic decor",
        "Candles, lanterns & LED lighting",
        "Professional photographer (1–1.5 hours)",
        "Dedicated proposal coordinator",
        "Setup & complete cleanup",
        "Weather & backup planning",
        "Transport coordination if needed",
      ]}
    />
  );
}
