"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const weddingTypes = [
  {
    title: "Intimate Weddings",
    guests: "2–20 guests",
    description: "An intimate celebration with your closest people, in a breathtaking Bali setting chosen just for you.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    title: "Destination Weddings",
    guests: "20–80 guests",
    description: "Full destination wedding coordination — venue, catering, decor, entertainment, and accommodation for your guests.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
  },
  {
    title: "Elopements",
    guests: "Just the two of you",
    description: "Skip the big event and elope in paradise. We handle the ceremony, styling, officiant, and a private dinner.",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
  },
];

export default function Weddings() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="weddings" className="py-24 md:py-36 bg-ivory relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">Beyond the Proposal</span>
          <h2 className="heading-lg mt-4 mb-6 text-navy-700">
            Destination{" "}
            <span className="text-gradient-gold italic">Wedding</span> Planning
          </h2>
          <p className="body-lg text-navy-200 max-w-2xl mx-auto">
            Already said yes? Let us plan the wedding too. From
            elopements for two to celebrations for eighty.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {weddingTypes.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className="group"
            >
              <div className="bg-white h-full card-hover overflow-hidden">
                <div className="relative h-[220px] overflow-hidden">
                  <Image
                    src={w.image}
                    alt={w.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-700/60 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="text-xs px-3 py-1 bg-primary text-navy-700 font-semibold tracking-wider uppercase">
                      {w.guests}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl mb-3 text-navy-700">
                    {w.title}
                  </h3>
                  <p className="text-navy-300 text-sm leading-relaxed">
                    {w.description}
                  </p>
                </div>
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
