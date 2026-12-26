import type { Metadata } from "next";
import PackagesPage from "./PackagesPage";

export const metadata: Metadata = {
  title: "Bali Proposal Packages & Prices | Flawless Proposal Bali",
  description:
    "Compare beach, cliff, villa, dinner and waterfall proposals by price, privacy and photography options. Ask for a quote for your Bali dates.",
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com/packages",
  },
};

export default function Page() {
  return <PackagesPage />;
}
