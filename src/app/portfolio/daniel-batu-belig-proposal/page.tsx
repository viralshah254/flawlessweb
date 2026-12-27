import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Daniel's Batu Belig Beach Proposal",
  description:
    "Golden hour on Batu Belig Beach — MARRY ME marquee lights, red roses, candles, and the Indian Ocean. See how we planned Daniel's unforgettable proposal.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/daniel-batu-belig-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/daniel-batu-belig-proposal",
    images: [{ url: "/images/proposals/beach-wide.jpg", width: 1200, height: 630, alt: "Daniel's MARRY ME beach proposal at Batu Belig Bali" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Daniel & Partner"
      location="Batu Belig Beach, Seminyak"
      type="Beach Proposal"
      date="July 2026"
      heroImage="/images/proposals/beach-wide.jpg"
      gallery={["/images/proposals/beach-wide.jpg", "/images/proposals/site-hero.jpg", "/images/proposals/gallery-02.jpg"]}
      story="Daniel wanted a cinematic beach proposal — the kind of moment that feels like a film. He asked for MARRY ME marquee lights, hundreds of red roses, and a path of candles leading across the sand. Batu Belig Beach in Seminyak was the perfect canvas: wide, golden, and dramatic at sunset."
      challenge="Batu Belig is one of Seminyak's most popular sunset beaches. We needed to create a large, spectacular installation — marquee lights, roses, and candles — while keeping it hidden until the last moment and managing foot traffic from beach walkers."
      solution="We positioned the setup in a quieter section of Batu Belig where the beach curves. Our team of six built the entire installation in 45 minutes, timing the final touches to coincide with Daniel's approach. A 'friendly' beach-goer (our coordinator) casually redirected foot traffic. The photographer was positioned at a beach bar with a 200mm lens."
      result="The marquee lights switched on as Daniel and his partner rounded the curve. She saw MARRY ME glowing against the sunset and the rose-lined pathway leading to Daniel on one knee. The whole beach watched and cheered when she said yes."
    />
  );
}
