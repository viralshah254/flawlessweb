"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const weddingFeatures = [
  {
    title: "Intimate Weddings",
    guests: "2–20 guests",
    description: "An intimate celebration with your closest people, in a breathtaking Bali setting chosen just for you.",
    icon: "💐",
  },
  {
    title: "Destination Weddings",
    guests: "20–80 guests",
    description: "Full destination wedding coordination — venue, catering, decor, entertainment, and accommodation for your guests.",
    icon: "🌺",
  },
  {
    title: "Elopements",
    guests: "Just the two of you",
    description: "Skip the big event and elope in paradise. We handle the ceremony, styling, officiant, and a private dinner.",
    icon: "🤍",
  },
];

export default function Weddings() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="weddings" className="py-20 md:py-32 relative overflow-hidden" ref={ref}>
      {/* Split background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-champagne via-ivory to-champagne" />
      </div>

      <div className="max-w-7xl mx-auto section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">Beyond the Proposal</span>
          <h2 className="heading-lg mt-4 mb-6">
            Destination{" "}
            <span className="text-gradient-gold italic">Wedding</span> Planning
          </h2>
          <p className="body-lg text-charcoal/60 max-w-2xl mx-auto">
            Already said yes? Let us plan the wedding too. From
            elopements for two to celebrations for eighty, we coordinate every
            detail of your Bali wedding.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {weddingFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 h-full card-hover border border-champagne/50">
                <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="font-playfair text-xl mb-2 text-charcoal">
                  {feature.title}
                </h3>
                <p className="text-primary text-sm font-medium mb-4">
                  {feature.guests}
                </p>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/bali-wedding-planner" className="btn-primary">
            Explore Wedding Packages
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
