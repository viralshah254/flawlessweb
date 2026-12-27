import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Bali Elopement Packages | Intimate Ceremonies for Two",
  description:
    "Elope in Bali with a private ceremony at a stunning location. Photography, flowers, officiant, and styling included. Stress-free planning from abroad.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/bali-elopement" },
  openGraph: {
    url: "https://www.flawlessbaliproposal.com/bali-elopement",
    images: [{ url: "/images/og-site-cliff.jpg", width: 1200, height: 630, alt: "Bali elopement ceremony on a clifftop" }],
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      title="Elopements in Bali"
      subtitle="Just the Two of You"
      packagesHref="/bali-wedding-packages"
      description="Skip the stress of a large wedding and elope in one of the most beautiful places on earth. We handle every detail — you just show up and say yes."
      heroImage="/images/proposals/site-cliff.jpg"
      features={[
        { title: "Cliffside Ceremonies", description: "Exchange vows above the Indian Ocean at Uluwatu, Balangan, or Gunung Payung with dramatic panoramic views." },
        { title: "Jungle & Waterfall", description: "Say your vows surrounded by lush tropical greenery at a hidden waterfall or overlooking the Ubud rice terraces." },
        { title: "Beach at Sunset", description: "Barefoot on the sand at golden hour. We style a floral arch, candles, and rose petals — just for the two of you." },
        { title: "Private Villa", description: "An intimate ceremony at a luxury private villa with pool, garden, and complete privacy." },
        { title: "Stress-Free Planning", description: "We coordinate everything from abroad — ceremony, styling, legalities, photography. All you need is your passport." },
        { title: "Add a Celebration", description: "Want a small dinner after the ceremony? We can add a private chef, wine pairing, or sunset cocktails for two." },
      ]}
      locations={["Uluwatu Cliffs", "Ubud Rice Terraces", "Seminyak Beach", "Nusa Dua", "Lovina", "Tegallalang"]}
      includes={[
        "Ceremony officiant",
        "Floral arch or ceremony backdrop",
        "Bridal bouquet & boutonniere",
        "Professional photographer (2 hours)",
        "Hair & makeup for the bride",
        "Ceremony styling & setup",
        "Legal marriage assistance",
        "Transport to ceremony location",
        "Light refreshments & champagne",
      ]}
      faqs={[
        { q: "What is the difference between an elopement and a small wedding?", a: "An elopement is just the two of you — no guests, no speeches, no seating charts. It is an intimate ceremony focused entirely on your commitment to each other, in a stunning Bali setting with professional photography to capture it all." },
        { q: "Is a Bali elopement legally binding?", a: "It can be. We arrange a legal ceremony officiant and handle the Indonesian paperwork. Many couples choose a symbolic ceremony in Bali and legalise at home — we support both options and walk you through the differences." },
        { q: "Can we elope in Bali with just a few days' notice?", a: "For a symbolic ceremony, yes — we have arranged elopements with as little as 72 hours' notice. A legal ceremony requires more lead time for document preparation, usually 2–3 weeks." },
        { q: "What do we wear?", a: "Anything you like — formal, relaxed, or somewhere in between. Many couples choose something lighter than a traditional wedding outfit since Bali is tropical. Our hair and makeup artist works with any style. We can recommend Bali-based tailors and boutiques if needed." },
        { q: "Can we add guests later or combine it with a celebration?", a: "Of course. Some couples elope privately and then host a dinner or party for friends and family the next day. We can plan both — the intimate ceremony and the celebration — as one seamless experience." },
      ]}
    />
  );
}
