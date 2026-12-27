import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Intimate Weddings in Bali | Small Guest Count, Big Moments",
  description:
    "Plan an intimate wedding in Bali for 10–40 guests. Full coordination, stunning venues, and every detail handled by our local team.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/intimate-wedding-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/intimate-wedding-bali",
    images: [{ url: "/images/og-site-dinner.jpg", width: 1200, height: 630, alt: "Intimate wedding celebration in Bali" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Intimate Weddings in Bali"
      subtitle="Small Guest Count, Big Moments"
      packagesHref="/bali-wedding-packages"
      description="Not an elopement and not a 200-person affair. Our intimate weddings are for couples who want their closest people in one of the most beautiful settings in the world."
      heroImage="/images/proposals/site-dinner.jpg"
      features={[
        { title: "10–40 Guests", description: "The perfect size for meaningful connection. Every guest gets your full attention, and every detail gets ours." },
        { title: "Venue Selection", description: "From clifftop terraces to jungle pavilions, we source venues that fit your style and guest count perfectly." },
        { title: "Full Event Design", description: "Custom floral installations, table settings, lighting design, and styling that tells your story." },
        { title: "Catering & Bar", description: "Indonesian and international cuisine, craft cocktails, wine pairings — we coordinate menus for every palate and dietary need." },
        { title: "Guest Experience", description: "Accommodation blocks, airport transfers, welcome dinner coordination, and an itinerary so your guests enjoy Bali too." },
        { title: "Multi-Day Celebrations", description: "Welcome dinner, ceremony day, and pool party brunch — we can plan two or three days of celebration." },
      ]}
      locations={["Uluwatu", "Ubud", "Seminyak", "Canggu", "Nusa Dua", "Jimbaran"]}
      includes={[
        "Dedicated wedding coordinator",
        "Venue sourcing & booking",
        "Full event design & floral styling",
        "Catering & bar coordination",
        "Photography & videography",
        "Ceremony officiant",
        "Hair & makeup",
        "Guest accommodation management",
        "Transport & logistics",
        "Wedding day timeline & coordination",
        "Welcome dinner planning",
      ]}
    />
  );
}
