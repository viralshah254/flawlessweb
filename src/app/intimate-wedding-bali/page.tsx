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
      faqs={[
        { q: "How many guests is an intimate wedding?", a: "We consider anything under 40 guests an intimate wedding. The sweet spot for Bali is 10–25 guests — large enough for the people who matter most, small enough for personal touches and exclusive venues." },
        { q: "What venues work for small guest counts?", a: "Bali has stunning options for intimate groups: private villa gardens, boutique resort terraces, clifftop chapels in Uluwatu, jungle pavilions in Ubud, and beachfront gazebos. Smaller venues are often more atmospheric than large ballrooms." },
        { q: "Can you help our guests plan their Bali trip?", a: "Yes. We provide a guest information pack with accommodation recommendations, transport advice, activity suggestions, and a curated Bali guide. We also coordinate airport transfers and can organise group activities like a welcome dinner or day trip." },
        { q: "What about a multi-day celebration?", a: "Many intimate weddings extend over 2–3 days: a welcome dinner on night one, the ceremony and reception on day two, and a relaxed pool brunch on day three. We plan the entire programme." },
        { q: "Do we need a wedding rehearsal?", a: "For an intimate wedding, we do a walk-through with you on the day before or the morning of — timing, positions, and sequence. It is relaxed and takes about 30 minutes. No formal rehearsal dinner is needed unless you want one." },
      ]}
    />
  );
}
