"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    phase: "The Dream",
    title: "It Starts With a Feeling",
    description: "You know she's the one. Now you need the moment to match what you feel — something extraordinary, in a place that takes her breath away.",
  },
  {
    phase: "The Discovery",
    title: "You Find Us",
    description: "A WhatsApp message, a video call, a shared Pinterest board. You tell us your story, and we start imagining possibilities you never knew existed.",
  },
  {
    phase: "The Craft",
    title: "We Build Your Moment",
    description: "While you're thousands of miles away, our team is scouting locations at sunrise, meeting florists, and rehearsing every detail. Your proposal is being born.",
  },
  {
    phase: "The Surprise",
    title: "The Day Arrives",
    description: "Your heart is pounding. The photographer is hidden. The flowers are perfect. You take her hand and walk toward the most important question of your life.",
  },
  {
    phase: "Forever",
    title: "She Said Yes",
    description: "Tears, laughter, champagne, and the golden Bali sunset wrapping around your brand new forever. This is the moment we live for.",
  },
];

export default function StoryJourney() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 md:py-36 bg-ivory relative overflow-hidden" ref={containerRef}>
      <div className="max-w-5xl mx-auto section-padding relative">
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            The Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-lg mt-4 text-navy-700"
          >
            Your Love Story,{" "}
            <span className="text-gradient-gold italic">Our Craft</span>
          </motion.h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-navy-700/10">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary to-primary/30"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {milestones.map((m, i) => (
              <motion.div
                key={m.phase}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`relative flex items-start gap-8 md:gap-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="w-10 h-10 bg-navy-700 flex items-center justify-center shadow-lg"
                  >
                    <span className="text-primary text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </motion.div>
                </div>

                <div className={`pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <p className="text-primary text-xs font-semibold tracking-[0.3em] uppercase mb-2">
                    {m.phase}
                  </p>
                  <h3 className="font-playfair text-2xl md:text-3xl text-navy-700 mb-3">
                    {m.title}
                  </h3>
                  <p className="text-navy-200 leading-relaxed">
                    {m.description}
                  </p>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
