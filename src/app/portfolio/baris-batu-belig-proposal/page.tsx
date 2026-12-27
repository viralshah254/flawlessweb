import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Baris's Heart Arch Beach Proposal",
  description:
    "A pink heart-shaped floral arch on Batu Belig Beach with candles and rose petals at golden hour. See how we planned Baris's magical proposal.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/baris-batu-belig-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/baris-batu-belig-proposal",
    images: [{ url: "/images/proposals/gallery-07.jpg", width: 1200, height: 630, alt: "Baris's heart arch proposal on Batu Belig Beach" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Baris & Partner"
      location="Batu Belig Beach, Seminyak"
      type="Beach Proposal"
      date="July 2026"
      heroImage="/images/proposals/gallery-07.jpg"
      gallery={["/images/proposals/gallery-07.jpg", "/images/proposals/site-beach.jpg", "/images/proposals/gallery-08.jpg"]}
      story="Baris wanted colour, romance, and a touch of magic. His vision was a pink heart-shaped floral arch on the beach — something his partner would see from a distance and walk toward. We designed a full installation: a 2.5-metre heart arch in blush and pink roses, flanked by candles in glass holders, with a rose petal pathway stretching 15 metres across the sand."
      challenge="Building a large freestanding arch on sand requires engineering — it cannot just sit on the surface. Batu Belig's late-afternoon wind also threatened the candles and petals. And Baris wanted the approach to feel cinematic, with his partner spotting the setup from far away."
      solution="We anchored the arch with buried weighted bases and reinforced the frame with internal supports. Glass hurricane holders protected every candle. The petal pathway was laid in the last 10 minutes to stay fresh. We positioned the couple's approach from the south, where the arch would be silhouetted against the sunset and visible from 100 metres away."
      result="His partner spotted the pink arch from the distance and started smiling before she could even tell what it was. By the time she reached the heart, surrounded by candles and roses with the sunset blazing behind, Baris was already on one knee."
    />
  );
}
