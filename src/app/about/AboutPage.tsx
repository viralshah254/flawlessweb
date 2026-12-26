"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";

const values = [
  { title: "Every Detail Matters", description: "From the angle of the sunset to the temperature of the champagne. We obsess over the details so you can be fully present." },
  { title: "Local Knowledge", description: "Born and raised in Bali, we have exclusive relationships with the best venues, photographers, and vendors on the island." },
  { title: "No Cookie-Cutter Proposals", description: "Every proposal is designed from scratch based on your story. We've never done the same setup twice." },
  { title: "Discretion First", description: "Your partner suspects nothing. We coordinate with hotels, restaurants, and drivers to keep the surprise airtight." },
];

const stats = [
  { value: "120+", label: "Proposals Planned" },
  { value: "5.0", label: "Google Rating" },
  { value: "100%", label: "She Said Yes" },
  { value: "6+", label: "Years in Bali" },
];

export default function AboutPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <SmoothScroll>
      <Header />
      <main>
        <section ref={heroRef} className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
          <motion.div className="absolute inset-0 -inset-y-10" style={{ y: imageY }}>
            <Image
              src="https://images.unsplash.com/photo-1604999333679-b86d54738315?w=1920&q=80"
              alt="Bali proposal setup with flowers and candles"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-700 via-navy-700/40 to-transparent" />
          <div className="relative z-10 max-w-4xl mx-auto section-padding pb-16 w-full">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-xs tracking-[0.3em] uppercase font-semibold"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-playfair text-4xl md:text-6xl text-white mt-3 leading-tight"
            >
              The Team Behind Your <span className="text-gradient-gold italic">Moment</span>
            </motion.h1>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-ivory">
          <div className="max-w-5xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Who We Are</span>
                <h2 className="font-playfair text-3xl md:text-4xl text-navy-700 mt-3 mb-6">
                  Bali&apos;s Proposal Specialists
                </h2>
                <div className="space-y-4 text-navy-300 text-sm leading-relaxed">
                  <p>
                    Flawless Proposal Bali was founded with one mission: to help men create
                    the most important surprise of their lives. What started as a passion for
                    creating beautiful moments has grown into Bali&apos;s most trusted proposal
                    planning team.
                  </p>
                  <p>
                    We&apos;ve planned over 120 proposals across every corner of Bali — from
                    hidden waterfalls in Munduk to dramatic clifftops in Uluwatu, private villas
                    in Seminyak to candlelit dinners in Jimbaran. Every single one has ended with &quot;Yes.&quot;
                  </p>
                  <p>
                    Our local knowledge is our edge. We&apos;re not an international agency
                    operating remotely — we live here, we know the vendors personally, and we
                    understand the rhythms of this island. That means better venues, better
                    timing, and no surprises (except the one you&apos;re planning).
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative aspect-[4/5]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80"
                  alt="Flawless Proposal team at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 border border-primary/10" />
              </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="font-playfair text-4xl md:text-5xl text-primary mb-2">{stat.value}</div>
                  <div className="text-[11px] text-navy-200 tracking-[0.2em] uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-14"
              >
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Why Us</span>
                <h2 className="font-playfair text-3xl md:text-4xl text-navy-700 mt-3">
                  Why Men Choose <span className="text-gradient-gold italic">Flawless</span>
                </h2>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-6">
                {values.map((value, i) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    className="bg-white p-7 border border-navy-700/5 hover:border-primary/20 transition-colors group"
                  >
                    <div className="w-8 h-[2px] bg-primary mb-5 group-hover:w-12 transition-all" />
                    <h3 className="font-playfair text-lg text-navy-700 mb-2">{value.title}</h3>
                    <p className="text-navy-300 text-sm leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-navy-700">
          <div className="max-w-4xl mx-auto section-padding text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Ready?</span>
              <h2 className="font-playfair text-3xl md:text-5xl text-white mt-4 mb-6">
                Your Story Starts With a Conversation
              </h2>
              <p className="font-cormorant text-lg text-white/40 max-w-xl mx-auto italic mb-10">
                Tell us about her. Tell us about the moment you knew.
                We&apos;ll take it from there.
              </p>
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-navy-700 px-10 py-4 text-sm uppercase tracking-[0.15em] font-semibold hover:bg-primary-light transition-colors"
              >
                Start Planning
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
