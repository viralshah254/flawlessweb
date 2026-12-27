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
    />
  );
}
