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
    />
  );
}
