import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Thomas's Fireworks Night Proposal",
  description:
    "A spectacular night proposal on Batu Belig Beach — fireworks, a red rose heart arch, and candles under the stars. Thomas's unforgettable moment.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/thomas-batu-belig-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/thomas-batu-belig-proposal",
    images: [{ url: "/images/proposals/gallery-06.jpg", width: 1200, height: 630, alt: "Thomas's fireworks night proposal at Batu Belig" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Thomas & Partner"
      location="Batu Belig Beach, Seminyak"
      type="Night Beach Proposal"
      date="July 2026"
      heroImage="/images/proposals/gallery-06.jpg"
      gallery={["/images/proposals/gallery-06.jpg", "/images/proposals/gallery-09.jpg", "/images/proposals/gallery-10.jpg"]}
      story="Thomas did not just want a proposal — he wanted a spectacle. His vision: a night beach proposal with a red rose heart arch, hundreds of candles under the stars, and fireworks the moment she said yes. We designed a full after-dark installation on Batu Belig Beach: a glowing heart arch in deep red roses, a pathway of candles in the sand, and a concealed pyrotechnics team waiting for the signal."
      challenge="Night proposals require different logistics than sunset setups. Lighting is critical — the scene needs to glow warmly enough for atmosphere and photographs, but not so brightly that it kills the intimacy. Coordinating fireworks on a public beach also required permits and safety planning."
      solution="We used over 200 candles in glass holders for warm, wind-proof light and added fairy lights woven through the arch for consistent illumination. Our photographer brought specialized low-light equipment. The pyrotechnics team was positioned 50 metres down the beach, out of sight, with a radio signal from our coordinator to fire the moment she said yes."
      result="Thomas walked his partner down a candlelit pathway to the glowing heart arch. As he knelt, the beach was quiet — just waves and candlelight. The moment she said yes, the sky erupted with fireworks. It was cinematic, emotional, and absolutely unforgettable."
    />
  );
}
