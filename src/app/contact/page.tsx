import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact the Bali Planning Team | Flawless Proposal Bali",
  description:
    "Get in touch with Flawless Proposal Bali. WhatsApp, call, or email us to start planning your dream proposal or destination wedding in Bali.",
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com/contact",
  },
};

export default function Page() {
  return <ContactPage />;
}
