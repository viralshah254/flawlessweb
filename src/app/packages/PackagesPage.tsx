"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection from "@/components/AnimatedSection";

const packages = [
  {
    name: "Intimate Beach",
    tagline: "Sunrise or sunset on the sand",
    price: "From IDR 5,000,000",
    priceUSD: "~USD $315",
    location: "Seminyak, Sanur, Melasti",
    includes: [
      "Beach location scouting & setup",
      "Floral styling (roses & tropical flowers)",
      "50+ candles & lanterns",
      "Rose petal pathway",
      "Professional photographer (1 hour)",
      "Dedicated proposal coordinator",
      "Setup & cleanup",
    ],
    addOns: ["Videographer", "Drone footage", "Musician"],
    gradient: "from-amber-600 to-orange-500",
    popular: false,
  },
  {
    name: "Clifftop Sunset",
    tagline: "Dramatic ocean panorama",
    price: "From IDR 8,500,000",
    priceUSD: "~USD $535",
    location: "Uluwatu, Balangan, Gunung Payung",
    includes: [
      "Private clifftop venue booking",
      "Premium floral arch & styling",
      "100+ candles & LED lights",
      "Pampas grass & tropical arrangement",
      "Professional photographer (1.5 hours)",
      "Dedicated proposal coordinator",
      "Champagne & setup/cleanup",
      "Sunset timing coordination",
    ],
    addOns: ["Videographer + drone", "Private dinner after", "Fireworks"],
    gradient: "from-blue-600 to-indigo-500",
    popular: true,
  },
  {
    name: "Private Villa",
    tagline: "Transform your villa into paradise",
    price: "From IDR 7,000,000",
    priceUSD: "~USD $440",
    location: "Your Bali villa",
    includes: [
      "Villa decoration design & setup",
      "Full floral styling (bedroom & living area)",
      "Candle pathway to proposal spot",
      "Professional photographer (1 hour)",
      "Proposal coordinator on-site",
      "Private dinner for two",
      "Setup while you're out exploring",
      "Complete cleanup",
    ],
    addOns: ["In-villa spa treatment", "Musician", "Custom neon sign"],
    gradient: "from-emerald-600 to-teal-500",
    popular: false,
  },
  {
    name: "Waterfall Adventure",
    tagline: "Hidden jungle magic",
    price: "From IDR 9,000,000",
    priceUSD: "~USD $565",
    location: "Ubud, Munduk, Sekumpul",
    includes: [
      "Secret waterfall location access",
      "Tropical floral arrangement",
      "Jungle pathway styling",
      "Professional photographer (2 hours)",
      "Adventure guide & coordinator",
      "Transport to location",
      "Champagne & celebration setup",
      "Rain contingency plan",
    ],
    addOns: ["Videographer", "Private lunch in Ubud", "Balinese ceremony blessing"],
    gradient: "from-cyan-600 to-teal-500",
    popular: false,
  },
  {
    name: "Romantic Dinner",
    tagline: "Candlelit under the stars",
    price: "From IDR 6,500,000",
    priceUSD: "~USD $410",
    location: "Jimbaran, Seminyak, Ubud",
    includes: [
      "Private dining venue booking",
      "Table decoration & floral centrepiece",
      "Candle & fairy light ambiance",
      "4-course dinner for two",
      "Professional photographer (45 min)",
      "Proposal coordinator",
      "Chef coordination for the moment",
      "Champagne toast",
    ],
    addOns: ["Live musician", "Custom cake", "Fireworks"],
    gradient: "from-rose-600 to-pink-500",
    popular: false,
  },
  {
    name: "Bespoke Experience",
    tagline: "If you can dream it, we build it",
    price: "Custom Quote",
    priceUSD: "Tell us your vision",
    location: "Anywhere in Bali",
    includes: [
      "Unlimited creative consultation",
      "Custom location sourcing",
      "Bespoke styling & design",
      "Full photographer & videographer team",
      "Dedicated senior coordinator",
      "Transport & logistics",
      "Special requests (fireworks, helicopter, performers)",
      "Full setup & cleanup",
    ],
    addOns: ["Multiple locations", "Pre-proposal activities", "Post-proposal celebration"],
    gradient: "from-violet-600 to-purple-500",
    popular: false,
  },
];

export default function PackagesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-charcoal via-[#2d1f1a] to-ivory relative">
          <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-label text-primary-light"
            >
              Packages & Prices
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-xl text-white mt-4 mb-6"
            >
              Explore Our Bali{" "}
              <span className="text-gradient-gold italic">Proposal</span> Packages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-cormorant text-xl text-white/60 max-w-2xl mx-auto"
            >
              Every package is a starting point. We personalise every detail
              to match your story, your partner, and your budget.
            </motion.p>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="py-16 md:py-24 bg-ivory" ref={ref}>
          <div className="max-w-7xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative group"
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className={`bg-white rounded-2xl overflow-hidden card-hover border ${
                    pkg.popular ? "border-primary/30 shadow-lg shadow-primary/10" : "border-champagne"
                  }`}>
                    {/* Header */}
                    <div className={`bg-gradient-to-r ${pkg.gradient} p-6 text-white`}>
                      <h3 className="font-playfair text-2xl mb-1">{pkg.name}</h3>
                      <p className="text-white/70 text-sm">{pkg.tagline}</p>
                    </div>

                    {/* Price */}
                    <div className="p-6 border-b border-champagne">
                      <p className="font-playfair text-2xl text-charcoal">{pkg.price}</p>
                      <p className="text-charcoal/40 text-sm">{pkg.priceUSD}</p>
                      <p className="text-primary text-xs mt-2 font-medium">{pkg.location}</p>
                    </div>

                    {/* Includes */}
                    <div className="p-6">
                      <p className="text-xs font-medium text-charcoal/40 uppercase tracking-wider mb-4">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2.5">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-charcoal/70">
                            <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>

                      {/* Add-ons */}
                      <button
                        onClick={() => setExpanded(expanded === i ? null : i)}
                        className="mt-4 text-xs text-primary hover:text-primary-dark transition-colors font-medium"
                      >
                        {expanded === i ? "Hide" : "Show"} popular add-ons
                      </button>
                      {expanded === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          className="mt-3 space-y-1.5"
                        >
                          {pkg.addOns.map((addon) => (
                            <p key={addon} className="text-xs text-charcoal/50 flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-primary/40" />
                              {addon}
                            </p>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    {/* CTA */}
                    <div className="p-6 pt-0">
                      <a
                        href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full text-center ${pkg.popular ? "btn-primary" : "btn-outline"} text-sm py-3`}
                      >
                        Get a Quote
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Note */}
            <AnimatedSection className="mt-16 max-w-3xl mx-auto text-center">
              <div className="bg-champagne/50 rounded-2xl p-8">
                <h3 className="font-playfair text-xl mb-3 text-charcoal">
                  Every Proposal is Custom
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  These packages are starting points. After our free consultation,
                  we&apos;ll design a personalised proposal that matches your vision,
                  your partner&apos;s personality, and your budget. No hidden fees —
                  you&apos;ll always know the full cost before committing.
                </p>
                <a
                  href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm mt-6"
                >
                  Book Free Consultation
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
