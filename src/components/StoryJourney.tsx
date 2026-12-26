"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const journeyMilestones = [
  {
    phase: "The Dream",
    title: "It Starts With a Feeling",
    description: "You know they're the one. Now you need the moment to match what you feel — something extraordinary, in a place that takes their breath away.",
    visual: "🌅",
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    phase: "The Discovery",
    title: "You Find Us",
    description: "A WhatsApp message, a video call, a shared Pinterest board. You tell us your story, and we start imagining possibilities you never knew existed.",
    visual: "💬",
    color: "from-rose-500/20 to-pink-500/20",
  },
  {
    phase: "The Craft",
    title: "We Build Your Moment",
    description: "While you're thousands of miles away, our team is scouting locations at sunrise, meeting florists, and rehearsing every detail. Your proposal is being born.",
    visual: "🌺",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    phase: "The Surprise",
    title: "The Day Arrives",
    description: "Your heart is pounding. The photographer is hidden. The flowers are perfect. You take their hand and walk toward the most important question of your life.",
    visual: "💍",
    color: "from-violet-500/20 to-purple-500/20",
  },
  {
    phase: "Forever",
    title: "They Said Yes",
    description: "Tears, laughter, champagne, and the golden Bali sunset wrapping around your brand new forever. This is the moment we live for.",
    visual: "✨",
    color: "from-primary/20 to-amber-500/20",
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
    <section className="py-20 md:py-32 bg-ivory relative overflow-hidden" ref={containerRef}>
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
      </div>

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
            className="heading-lg mt-4"
          >
            Your Love Story,{" "}
            <span className="text-gradient-gold italic">Our Craft</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical progress line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-charcoal/10">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary to-primary/30"
            />
          </div>

          {/* Milestones */}
          <div className="space-y-16 md:space-y-24">
            {journeyMilestones.map((milestone, i) => (
              <motion.div
                key={milestone.phase}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`relative flex items-start gap-8 md:gap-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
                  >
                    <span className="text-white text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className={`inline-block mb-4 p-4 rounded-2xl bg-gradient-to-br ${milestone.color}`}>
                    <span className="text-3xl">{milestone.visual}</span>
                  </div>
                  <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-2">
                    {milestone.phase}
                  </p>
                  <h3 className="font-playfair text-2xl md:text-3xl text-charcoal mb-3">
                    {milestone.title}
                  </h3>
                  <p className="text-charcoal/60 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                {/* Empty space for alternating layout (desktop) */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
