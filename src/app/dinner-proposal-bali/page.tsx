import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Romantic Dinner Proposal in Bali",
  description: "An intimate candlelit dinner under the stars. We coordinate the table, chef, and hidden photographer for the perfect moment.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/dinner-proposal-bali" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/dinner-proposal-bali",
    images: [{ url: "/images/og-site-dinner.jpg", width: 1200, height: 630, alt: "Romantic dinner proposal in Bali with neon sign" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Romantic Dinner Proposals"
      subtitle="Dining Experiences"
      description="An intimate candlelit dinner under the Bali stars. Our team decorates the table, coordinates with the chef, and signals your photographer at the perfect moment."
      heroImage="/images/proposals/site-dinner.jpg"
      features={[
        { title: "Private Dining Venues", description: "Handpicked restaurants with private tables overlooking the ocean, rice fields, or jungle." },
        { title: "Chef Coordination", description: "We brief the chef so the proposal moment happens between courses, not during the main." },
        { title: "Candlelight Ambiance", description: "Your table glows with candles, fairy lights, and florals. The ambiance does half the work." },
        { title: "Natural Excuse", description: "A dinner reservation is the perfect cover story. Your partner won't suspect a thing." },
        { title: "Hidden Photographer", description: "Positioned at a nearby table or discreet vantage point, capturing the genuine surprise." },
        { title: "Post-Proposal Celebration", description: "The restaurant can prepare a special dessert, champagne, or even a private area for celebration." },
      ]}
      locations={["Jimbaran", "Seminyak", "Ubud", "Canggu", "Uluwatu"]}
      includes={[
        "Private dining venue booking",
        "Table decoration & floral centrepiece",
        "Candle & fairy light ambiance",
        "4-course dinner for two",
        "Professional photographer (45 min)",
        "Proposal coordinator",
        "Chef coordination for timing",
        "Champagne toast",
      ]}
      faqs={[
        { q: "What kind of restaurants do you work with?", a: "We partner with Bali's top private dining venues — from beachfront tables in Jimbaran to jungle terraces in Ubud and rooftop restaurants in Seminyak. Each venue is vetted for privacy, ambiance, and food quality." },
        { q: "Can I customise the menu?", a: "Yes. We coordinate with the chef to create a bespoke menu — whether your partner loves Indonesian cuisine, fine dining, or has specific dietary needs. We can include personal touches like a favourite dish or a shared memory on the menu card." },
        { q: "How does the proposal moment happen during dinner?", a: "We choreograph the moment with the restaurant staff. The most popular approach: the ring arrives under a custom dessert cloche, with the photographer positioned discreetly nearby. We can also arrange musicians, a special message on the plate, or a fireworks display." },
        { q: "Will other diners see?", a: "We exclusively book private dining areas whenever possible — a secluded table, a private room, or an entire terrace. If the venue is semi-private, we position your table for maximum intimacy and ensure the photographer blends in naturally." },
        { q: "What is the typical budget for a dinner proposal?", a: "Contact us for a custom quote. The cost depends on the venue, cuisine, number of courses, and any extras like musicians or fireworks. We work within a range of budgets and always find the best option for your vision." },
        { q: "Can we do sunset and dinner together?", a: "Yes — a sunset setup followed immediately by dinner is our most popular combination. We arrange the transition seamlessly: proposal at golden hour, then walk straight into your candlelit dinner." },
      ]}
    />
  );
}
