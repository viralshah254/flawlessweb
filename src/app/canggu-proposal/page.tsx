import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Canggu Proposal Planner",
  description:
    "Plan a surprise marriage proposal in Canggu, Bali. Black sand beaches, rice field villas, and bohemian-chic dining — coordinated by our local team.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/canggu-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/canggu-proposal",
    images: [{ url: "/images/og-site-beach.jpg", width: 1200, height: 630, alt: "Marriage proposal setup in Canggu Bali" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Proposals in Canggu"
      subtitle="Canggu, Bali"
      description="Canggu blends Bali's surf-town charm with rice field tranquillity. Its dramatic black sand beaches, boho-chic villas, and stunning rice paddy sunsets make it one of the most atmospheric locations for a proposal in Bali."
      heroImage="/images/proposals/site-beach.jpg"
      features={[
        { title: "Echo Beach & Batu Bolong", description: "Canggu's signature beaches with dramatic black volcanic sand. Quieter than Seminyak, with incredible sunset colours." },
        { title: "Rice Field Villas", description: "Canggu still has rice fields between its neighbourhoods. We set up proposals at villas with uninterrupted paddy views." },
        { title: "Tanah Lot Sunset", description: "The iconic sea temple is 20 minutes from Canggu. We coordinate timing so you propose as the sun sets behind the temple." },
        { title: "Bohemian Dining", description: "Private dinner proposals at Canggu's best restaurants — La Brisa, The Lawn, or a hidden garden venue with fairy lights." },
        { title: "Surf & Surprise", description: "Your partner thinks it's a beach day. After sunset surf watching, they walk into a fully styled proposal on the sand." },
        { title: "Villa Pool Parties", description: "After they say yes, celebrate with a private pool setup — floating flowers, champagne, and a Balinese feast." },
      ]}
      locations={["Echo Beach", "Batu Bolong", "Berawa", "Pererenan", "Tanah Lot"]}
      includes={[
        "Location scouting in the Canggu area",
        "Full floral styling & romantic decor",
        "Candles, lanterns & ambient lighting",
        "Professional photographer (1–1.5 hours)",
        "Dedicated proposal coordinator",
        "Setup & complete cleanup",
        "Weather & backup planning",
        "Transport coordination if needed",
      ]}
    />
  );
}
