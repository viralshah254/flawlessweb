"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";

const packages = [
  {
    name: "Intimate Beach",
    tagline: "Sunrise or sunset on the sand",
    price: "From IDR 5,000,000",
    priceUSD: "~USD $315",
    location: "Seminyak, Sanur, Melasti",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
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
    popular: false,
    href: "/beach-proposal-bali",
  },
  {
    name: "Clifftop Sunset",
    tagline: "Dramatic ocean panorama",
    price: "From IDR 8,500,000",
    priceUSD: "~USD $535",
    location: "Uluwatu, Balangan, Gunung Payung",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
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
    popular: true,
    href: "/uluwatu-cliff-proposal",
  },
  {
    name: "Private Villa",
    tagline: "Transform your villa into paradise",
    price: "From IDR 7,000,000",
    priceUSD: "~USD $440",
    location: "Your Bali villa",
    image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=800&q=80",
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
    popular: false,
    href: "/villa-proposal-bali",
  },
  {
    name: "Waterfall Adventure",
    tagline: "Hidden jungle magic",
    price: "From IDR 9,000,000",
    priceUSD: "~USD $565",
    location: "Ubud, Munduk, Sekumpul",
    image: "https://images.unsplash.com/photo-1512757776214-26d36777b513?w=800&q=80",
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
    popular: false,
    href: "/waterfall-proposal-bali",
  },
  {
    name: "Romantic Dinner",
    tagline: "Candlelit under the stars",
    price: "From IDR 6,500,000",
    priceUSD: "~USD $410",
    location: "Jimbaran, Seminyak, Ubud",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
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
    popular: false,
    href: "/dinner-proposal-bali",
  },
  {
    name: "Bespoke Experience",
    tagline: "If you can dream it, we build it",
    price: "Custom Quote",
    priceUSD: "Tell us your vision",
    location: "Anywhere in Bali",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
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
    popular: false,
    href: "/custom-proposal-bali",
  },
];

export default function PackagesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <SmoothScroll>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy-700 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.8) 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
          <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary text-xs tracking-[0.3em] uppercase font-semibold"
            >
              Packages & Prices
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-playfair text-4xl md:text-6xl text-white mt-4 mb-6"
            >
              Explore Our Bali{" "}
              <span className="text-gradient-gold italic">Proposal</span> Packages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-cormorant text-xl text-white/50 max-w-2xl mx-auto italic"
            >
              Every package is a starting point. We personalise every detail
              to match your story, your partner, and your budget.
            </motion.p>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-ivory" ref={ref}>
          <div className="max-w-7xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="relative group"
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <span className="bg-primary text-navy-700 text-[10px] font-bold px-4 py-1.5 uppercase tracking-[0.15em]">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className={`bg-white overflow-hidden border transition-colors ${
                    pkg.popular ? "border-primary/30 shadow-lg shadow-primary/10" : "border-navy-700/5 hover:border-primary/20"
                  }`}>
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={pkg.image}
                        alt={pkg.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-700/60 to-transparent" />
                      <div className="absolute bottom-4 left-5">
                        <h3 className="font-playfair text-xl text-white">{pkg.name}</h3>
                        <p className="text-white/60 text-xs">{pkg.tagline}</p>
                      </div>
                    </div>

                    <div className="p-5 border-b border-navy-700/5">
                      <p className="font-playfair text-2xl text-navy-700">{pkg.price}</p>
                      <p className="text-navy-200 text-sm">{pkg.priceUSD}</p>
                      <p className="text-primary text-xs mt-2 font-medium">{pkg.location}</p>
                    </div>

                    <div className="p-5">
                      <p className="text-[10px] font-semibold text-navy-200 uppercase tracking-[0.2em] mb-4">
                        What&apos;s included
                      </p>
                      <ul className="space-y-2">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-navy-300">
                            <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>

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
                            <p key={addon} className="text-xs text-navy-200 flex items-center gap-2">
                              <span className="w-1 h-1 bg-primary/40" />
                              {addon}
                            </p>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    <div className="p-5 pt-0 flex gap-3">
                      <a
                        href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 text-center text-sm py-3 uppercase tracking-[0.1em] font-semibold transition-colors ${
                          pkg.popular
                            ? "bg-primary text-navy-700 hover:bg-primary-light"
                            : "border border-navy-700/10 text-navy-700 hover:border-primary hover:text-primary"
                        }`}
                      >
                        Get a Quote
                      </a>
                      <a
                        href={pkg.href}
                        className="text-sm py-3 px-4 text-primary hover:text-primary-dark transition-colors font-medium"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-20 max-w-3xl mx-auto text-center"
            >
              <div className="bg-navy-700 p-10 md:p-14">
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Custom</span>
                <h3 className="font-playfair text-2xl md:text-3xl text-white mt-3 mb-4">
                  Every Proposal is Custom
                </h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-lg mx-auto">
                  These packages are starting points. After our free consultation,
                  we&apos;ll design a personalised proposal that matches your vision,
                  your partner&apos;s personality, and your budget. No hidden fees.
                </p>
                <a
                  href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-navy-700 px-8 py-4 text-sm uppercase tracking-[0.15em] font-semibold mt-8 hover:bg-primary-light transition-colors"
                >
                  Book Free Consultation
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
