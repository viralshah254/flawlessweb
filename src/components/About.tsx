"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="about" className="py-20 md:py-32 bg-ivory relative overflow-hidden" ref={ref}>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto section-padding relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main image placeholder */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/50 to-primary-dark/60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/90">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <span className="font-playfair text-5xl italic">fp</span>
                    </div>
                    <p className="font-cormorant text-xl italic">Abeng & Nalita</p>
                    <p className="text-sm text-white/60 mt-1">Founders</p>
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-6 -right-6 md:right-6 bg-white rounded-xl shadow-xl p-5 max-w-[200px]"
              >
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-charcoal font-semibold text-sm">5.0 Rating</p>
                <p className="text-charcoal/50 text-xs">120+ Google Reviews</p>
              </motion.div>

              {/* Years badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute -top-4 -left-4 md:left-4 w-20 h-20 bg-primary rounded-full flex flex-col items-center justify-center shadow-lg text-white"
              >
                <span className="font-playfair text-xl font-bold leading-none">6+</span>
                <span className="text-[10px] uppercase tracking-wider">Years</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label">Our Story</span>
            <h2 className="heading-lg mt-4 mb-6">
              Why Couples Choose{" "}
              <span className="text-gradient-gold italic">Flawless</span>
            </h2>

            <div className="space-y-5 body-lg text-charcoal/70">
              <p>
                We&apos;re Abeng and Nalita, a Balinese husband-and-wife team who
                believe every love story deserves a chapter set in paradise.
              </p>
              <p>
                Since founding Flawless Proposal Bali, we&apos;ve planned over 120
                surprise proposals across the island — from hidden waterfalls in
                Ubud to private cliff terraces overlooking the Indian Ocean. We
                know every venue, every sunset angle, and every florist who can
                make your vision bloom.
              </p>
              <p>
                Our secret? We treat every proposal as if it were our own. We
                obsess over the details so you can focus on what matters — the
                person you love.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                { label: "Personalised Design", desc: "Every setup is unique to your story" },
                { label: "Local Expertise", desc: "Born and raised in Bali" },
                { label: "Secret Photography", desc: "Capturing the real reaction" },
                { label: "End-to-End Planning", desc: "From concept to champagne toast" },
              ].map((item) => (
                <div key={item.label} className="group">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 group-hover:scale-150 transition-transform" />
                    <div>
                      <h4 className="font-medium text-charcoal text-sm">{item.label}</h4>
                      <p className="text-charcoal/50 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Meet Us on WhatsApp
              </a>
              <a href="#portfolio" className="btn-outline text-sm">
                See Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
