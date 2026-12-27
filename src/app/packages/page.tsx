import type { Metadata } from "next";
import PackagesPage from "./PackagesPage";

export const metadata: Metadata = {
  title: "Bali Proposal Packages | Flawless Proposal Bali",
  description:
    "Compare beach, cliff, villa, dinner and waterfall proposal packages by location, privacy and photography options. Ask for a quote for your Bali dates.",
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com/packages",
  },
};

export default function Page() {
  return <PackagesPage />;
}
