import type { Metadata } from "next";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Our Portfolio | Real Proposals Planned in Bali",
  description:
    "Browse real marriage proposals we have planned across Bali — beach setups, cliff ceremonies, villa surprises, and more. See why couples trust Flawless Proposal Bali.",
  alternates: { canonical: "https://www.flawlessbaliproposal.com/portfolio" },
};

export default function Page() {
  return (
    <main className="pt-20">
      <section className="bg-navy-700 py-20 md:py-28">
        <div className="max-w-4xl mx-auto section-padding text-center">
          <span className="text-primary text-xs font-semibold uppercase tracking-[0.25em]">
            Our Work
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white mt-4 mb-6">
            Real Proposals We&apos;ve{" "}
            <span className="text-gradient-gold italic">Planned</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Every proposal has its own story. Here are some of the unforgettable
            moments we&apos;ve helped create for couples from around the world.
          </p>
        </div>
      </section>
      <Projects />
      <Testimonials />
    </main>
  );
}
