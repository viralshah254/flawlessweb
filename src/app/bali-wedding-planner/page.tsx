import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Destination Wedding Planner",
  description:
    "Planning your wedding in Bali from abroad? Meet the local team, explore real weddings and ask what we can coordinate for your date and guest count.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/bali-wedding-planner" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/bali-wedding-planner",
    images: [{ url: "/images/og-story-roses.jpg", width: 1200, height: 630, alt: "Bali destination wedding planning by Flawless Proposal" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Destination Weddings in Bali"
      subtitle="Wedding Planning"
      packagesHref="/bali-wedding-packages"
      description="From elopements for two to celebrations for eighty guests, we coordinate every detail of your Bali wedding. Meet the local team who makes it happen."
      heroImage="/images/proposals/story-roses.jpg"
      features={[
        { title: "Full Wedding Coordination", description: "Venue, catering, decor, entertainment, accommodation, transport — we handle every element." },
        { title: "Venue Partnerships", description: "Exclusive access and preferred rates at Bali's most beautiful wedding venues." },
        { title: "Intimate & Elopements", description: "Specialising in celebrations for 2–80 guests. Every size gets the same attention to detail." },
        { title: "Cultural Ceremonies", description: "We can include Balinese blessings, traditional music, and cultural elements in your celebration." },
        { title: "Guest Management", description: "Accommodation blocks, airport transfers, welcome dinners — we look after your guests too." },
        { title: "Proposal to Wedding", description: "Many of our proposal couples come back for the wedding. We already know your story." },
      ]}
      locations={["Uluwatu", "Ubud", "Seminyak", "Canggu", "Nusa Dua", "Jimbaran"]}
      includes={[
        "Free initial consultation",
        "Venue sourcing & booking",
        "Full event design & styling",
        "Catering coordination",
        "Photography & videography team",
        "Wedding day coordination",
        "Guest accommodation management",
        "Ceremony officiant",
        "Transport logistics",
      ]}
      faqs={[
        { q: "Can you plan a destination wedding from overseas?", a: "That is what we do best. Most of our couples plan their entire Bali wedding remotely. We handle site visits, vendor meetings, tastings, and logistics on the ground while you approve everything via video calls and mood boards." },
        { q: "How far in advance should we book?", a: "For a full destination wedding in Bali, we recommend 6–12 months. This gives enough time for venue booking, visa planning, and guest travel arrangements. Smaller celebrations can be arranged in 3–4 months." },
        { q: "Do you handle legal paperwork for marriage in Bali?", a: "Yes. We guide you through Indonesia's marriage requirements — document preparation, translations, ceremony officiant, and registration. We also advise on whether a legal ceremony in Bali or a symbolic ceremony suits your situation." },
        { q: "What is the best season for a Bali wedding?", a: "April to October is Bali's dry season and the most popular time for weddings. June to August has the least rainfall. However, Bali's tropical climate means even the wet season (November–March) has plenty of sunny days — and lower prices." },
        { q: "Can you plan the proposal and the wedding?", a: "Yes — many couples return to us after the proposal. We already know your story, your style preferences, and your partner's taste. This continuity makes the wedding planning smoother and more personal." },
      ]}
    />
  );
}
