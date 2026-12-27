import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Chirag's Sanur Beach Proposal",
  description:
    "See how we planned Chirag's sunrise beach proposal in Sanur, Bali — a floral arch on the sand, hidden photographer, and the Indian Ocean at dawn.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/chirag-sanur-beach-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/chirag-sanur-beach-proposal",
    images: [{ url: "/images/proposals/beach-arch.jpg", width: 1200, height: 630, alt: "Chirag's beach proposal in Sanur Bali" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Chirag & Partner"
      location="Sanur Beach, Bali"
      type="Beach Proposal"
      date="July 2026"
      heroImage="/images/proposals/beach-arch.jpg"
      gallery={["/images/proposals/beach-arch.jpg", "/images/proposals/site-beach.jpg", "/images/proposals/gallery-01.jpg"]}
      story="Chirag wanted something classic and timeless — a sunrise proposal on the beach with nobody around. He had been carrying the ring for a week, waiting for the perfect moment. We scouted Sanur Beach for the quietest stretch of sand with the best eastern view, then built a full floral arch with white and pink roses facing the ocean."
      challenge="Sanur faces east, which means sunrise proposals. The timing window is narrow — we needed everything set up in darkness before 5:30 AM, with the arch positioned so the first light would frame the moment perfectly."
      solution="Our team arrived at 4 AM to build the entire setup by torchlight. We used battery-powered LED candles (wind-proof for the morning breeze) and positioned the photographer behind a fishing boat 30 metres away with a telephoto lens. Chirag walked his partner down a rose-petal pathway as the sun broke the horizon."
      result="She said yes as the sky turned gold. The photographs captured the entire sequence — the approach, the surprise, the moment, and the celebration — all with Bali's sunrise as the backdrop."
    />
  );
}
