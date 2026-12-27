import type { Metadata } from "next";
import CaseStudy from "../CaseStudyTemplate";

export const metadata: Metadata = {
  title: "Gopal's Balangan Cliff Sunset Proposal",
  description:
    "Dramatic Balangan cliffs at sunset — Gopal's proposal was planned while the couple enjoyed a spa day. See the full story and photos.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio/gopal-balangan-cliff-proposal" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/portfolio/gopal-balangan-cliff-proposal",
    images: [{ url: "/images/proposals/gallery-05.jpg", width: 1200, height: 630, alt: "Gopal's cliff proposal at Balangan Bali" }],
  },
};

export default function Page() {
  return (
    <CaseStudy
      couple="Gopal & Partner"
      location="Balangan Cliff, Uluwatu"
      type="Cliff Proposal"
      date="May 2026"
      heroImage="/images/proposals/gallery-05.jpg"
      gallery={["/images/proposals/gallery-05.jpg", "/images/proposals/site-cliff.jpg", "/images/proposals/gallery-04.jpg"]}
      story="Gopal planned the entire proposal from Singapore. He wanted his partner completely relaxed and unsuspecting — so we coordinated a full day: a couples' spa treatment at a nearby resort while our team transformed a private cliff terrace at Balangan into a floral paradise. The timing was precise: spa finishes at 5 PM, golden hour at 5:45."
      challenge="Coordinating a seamless handoff between the spa and the proposal site while keeping everything a surprise. Gopal's partner is perceptive, so the cover story and logistics had to be airtight. The cliff terrace also required approval from the landowner."
      solution="We arranged the spa booking ourselves and coordinated with the resort concierge. At 5 PM, a driver (our coordinator in disguise) met the couple and drove the scenic route to Balangan — timing the arrival perfectly for golden hour. The landowner was briefed and kept the terrace closed all afternoon for our setup."
      result="When they arrived at the cliff edge, Gopal's partner gasped. The terrace was covered in flowers, candles lined the pathway, and the Indian Ocean stretched to the horizon below. Gopal dropped to one knee with the sunset behind him. The photos are some of the most dramatic we have ever captured."
    />
  );
}
