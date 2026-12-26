import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Destination Wedding Planner",
  description:
    "Planning your wedding in Bali from abroad? Meet the local team, explore real weddings and ask what we can coordinate for your date and guest count.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/bali-wedding-planner" },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Destination Weddings in Bali"
      subtitle="Wedding Planning"
      description="From elopements for two to celebrations for eighty guests, we coordinate every detail of your Bali wedding. Meet the local team who makes it happen."
      heroImage="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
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
      price="From IDR 25,000,000"
      priceNote="~USD $1,575 · Varies by guest count & venue"
    />
  );
}
