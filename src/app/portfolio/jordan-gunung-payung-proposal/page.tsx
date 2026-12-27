import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Jordan's Gunung Payung Clifftop Proposal",
  description:
    "A secluded clifftop proposal above one of Bali's hidden beaches — pampas grass, tropical flowers, and a secret photographer. Jordan's story.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/jordan-gunung-payung-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/jordan-gunung-payung-proposal",
    images: [{ url: "/images/proposals/site-cliff.jpg", width: 1200, height: 630, alt: "Jordan's clifftop proposal at Gunung Payung Bali" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Jordan & Partner"
      location="Gunung Payung, South Bali"
      type="Cliff Proposal"
      date="June 2026"
      heroImage="/images/proposals/site-cliff.jpg"
      gallery={["/images/proposals/site-cliff.jpg", "/images/proposals/gallery-05.jpg", "/images/proposals/gallery-03.jpg"]}
      story="Jordan wanted something remote and dramatic — a place where it felt like just the two of them in the world. Gunung Payung is a hidden clifftop above a secluded beach in South Bali. The views are breathtaking and the privacy is absolute. We built a natural bohemian setup with pampas grass, tropical flowers, and candles along the cliff edge."
      challenge="Gunung Payung is remote. Vehicle access to the clifftop is limited, and all materials had to be carried up a steep trail. The venue has no power supply, and the wind at the cliff edge is strong enough to extinguish candles."
      solution="Our team made two trips to carry materials up to the site, arriving three hours early. We used weighted candle holders and LED alternatives for the windiest spots, and created a natural windbreak with pampas grass arrangements. The photographer arrived separately and positioned themselves behind a rock outcrop with a clear sightline."
      result="Jordan led his partner along a narrow trail to the cliff edge, where the setup appeared as they turned a corner. The surprise was total. With nothing but ocean, sky, and flowers around them, it was exactly the private, dramatic moment Jordan had imagined."
    />
  );
}
