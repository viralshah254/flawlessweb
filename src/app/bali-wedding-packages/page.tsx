import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Wedding Packages",
  description:
    "All-inclusive Bali wedding packages from intimate elopements to grand celebrations. Transparent pricing, flexible options, and full coordination included.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/bali-wedding-packages" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/bali-wedding-packages",
    images: [{ url: "/images/og-story-roses.jpg", width: 1200, height: 630, alt: "Bali wedding packages by Flawless Proposal" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Wedding Packages & Pricing"
      subtitle="Bali Weddings"
      packagesHref="/bali-wedding-packages"
      description="Transparent, all-inclusive wedding packages designed for couples planning from abroad. Every package includes a dedicated coordinator, venue sourcing, and full event design."
      heroImage="/images/proposals/story-roses.jpg"
      features={[
        { title: "Intimate Elopement", description: "For 2–10 guests. A beautifully styled ceremony at a private venue with officiant, photographer, and floral styling." },
        { title: "Garden Celebration", description: "For 10–30 guests. Full ceremony and reception coordination, catering, floral design, and entertainment." },
        { title: "Grand Wedding", description: "For 30–80+ guests. Complete event management with multi-day itinerary, welcome dinner, ceremony, reception, and guest logistics." },
        { title: "Proposal + Wedding Bundle", description: "Many couples return for their wedding after we plan their proposal. Bundle both and save with a combined package." },
        { title: "Add-On Experiences", description: "Helicopter arrivals, fireworks displays, traditional Balinese blessings, live bands, and surprise entertainment." },
        { title: "Custom Package", description: "Every wedding is unique. Tell us your vision and guest count, and we will build a bespoke package with transparent pricing." },
      ]}
      locations={["Uluwatu", "Ubud", "Seminyak", "Canggu", "Nusa Dua", "Jimbaran"]}
      includes={[
        "Dedicated wedding coordinator",
        "Venue sourcing & site visits",
        "Full event design & styling",
        "Catering & bar coordination",
        "Professional photography & videography",
        "Floral arrangements & decor",
        "Ceremony officiant",
        "Hair & makeup artist",
        "Wedding day timeline management",
        "Guest accommodation & transport",
      ]}
      faqs={[
        { q: "Can I mix and match elements from different packages?", a: "Absolutely. Our packages are starting points, not rigid menus. Want the floral scope of one package with the photography coverage of another? We build a custom quote tailored to exactly what you want." },
        { q: "Are there hidden costs?", a: "No. We provide a detailed, transparent breakdown so you know exactly where every dollar goes — venue, catering, flowers, photography, and coordination. Any optional extras are quoted separately before you commit." },
        { q: "What is included in the coordination fee?", a: "Your dedicated wedding coordinator manages all vendor communication, timeline creation, rehearsal walk-through, and full day-of coordination. They are your single point of contact from first call to final dance." },
        { q: "Do you offer payment plans?", a: "Yes. We typically work with a deposit to secure the date, a second payment at the halfway point, and a final balance 4 weeks before the wedding. We are flexible and happy to discuss what works for you." },
        { q: "What happens if we need to change the date?", a: "Life happens. We accommodate date changes with as much flexibility as possible. Venue and vendor availability is the main factor — the earlier you let us know, the more options we have." },
      ]}
    />
  );
}
