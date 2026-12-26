import type { Metadata } from "next";
import AboutPage from "./AboutPage";

export const metadata: Metadata = {
  title: "Meet Abeng & Nalita | Flawless Proposal Bali",
  description:
    "The local Bali team behind 120+ surprise proposals. Learn how Flawless Proposal Bali creates unforgettable moments across the island.",
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com/about",
  },
};

export default function Page() {
  return <AboutPage />;
}
