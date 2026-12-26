import type { Metadata } from "next";
import Services from "@/components/Services";
import Process from "@/components/Process";

export const metadata: Metadata = {
  title: "Proposal & Wedding Services in Bali | Flawless Proposal Bali",
  description:
    "Beach proposals, cliff proposals, villa setups, waterfall surprises, dinner proposals, and fully custom experiences. Explore all our Bali proposal and wedding services.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/services" },
};

export default function Page() {
  return (
    <main className="pt-20">
      <section className="bg-navy-700 py-20 md:py-28">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="text-primary text-xs font-semibold uppercase tracking-[0.25em]">
            What We Do
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Our <span className="text-gradient-gold italic">Services</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            From beachside proposals at sunset to grand villa celebrations with
            fireworks — we design, coordinate, and execute unforgettable moments
            across Bali.
          </p>
        </div>
      </section>
      <Services />
      <Process />
    </main>
  );
}
