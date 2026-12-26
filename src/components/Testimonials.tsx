"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const testimonials = [
  {
    name: "James & Sarah",
    location: "United Kingdom",
    text: "Abeng and Nalita made everything so seamless. They set up the most beautiful cliff proposal at sunset while we were at dinner nearby. When I walked Sarah to the edge, she was completely speechless. The photos came out incredible.",
    type: "Cliff Proposal, Uluwatu",
    rating: 5,
  },
  {
    name: "Michael & Emma",
    location: "Australia",
    text: "I was so nervous about planning a proposal from overseas, but the Flawless team made it effortless. They WhatsApped me updates every day, scouted three beach locations, and the final setup was beyond anything I imagined.",
    type: "Beach Proposal, Seminyak",
    rating: 5,
  },
  {
    name: "David & Maria",
    location: "Germany",
    text: "The villa was completely transformed when we arrived. Rose petals, candles everywhere, a private dinner with a Balinese chef. Maria had no idea. The photographer was hiding in the garden the whole time!",
    type: "Villa Proposal, Canggu",
    rating: 5,
  },
  {
    name: "Alex & Priya",
    location: "United States",
    text: "We found Flawless through Google and read every review. They deserve every five-star rating. The waterfall location they found was absolutely magical. This was the best decision of our entire Bali trip.",
    type: "Waterfall Proposal, Ubud",
    rating: 5,
  },
  {
    name: "Tom & Lisa",
    location: "Canada",
    text: "From the first WhatsApp message to the champagne toast after she said yes, everything was perfect. The team even coordinated with our hotel to make sure the excuse to leave was believable. True professionals.",
    type: "Dinner Proposal, Jimbaran",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 md:py-32 bg-charcoal relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(200,149,108,0.5) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">Love Letters</span>
          <h2 className="heading-lg mt-4 mb-4 text-white">
            What Our{" "}
            <span className="text-gradient-gold italic">Couples</span> Say
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="relative min-h-[300px]">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                opacity: current === i ? 1 : 0,
                y: current === i ? 0 : 20,
                scale: current === i ? 1 : 0.95,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`absolute inset-0 ${current === i ? "pointer-events-auto" : "pointer-events-none"}`}
            >
              <div className="text-center max-w-3xl mx-auto">
                {/* Quote mark */}
                <div className="mb-8">
                  <svg className="w-12 h-12 mx-auto text-primary/40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4V21H0z" />
                  </svg>
                </div>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote text */}
                <p className="font-cormorant text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed italic mb-8">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Attribution */}
                <div>
                  <p className="text-white font-medium">{t.name}</p>
                  <p className="text-white/40 text-sm">{t.location}</p>
                  <p className="text-primary/60 text-xs mt-1 tracking-wider uppercase">
                    {t.type}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                current === i
                  ? "w-8 h-2 bg-primary"
                  : "w-2 h-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Google reviews CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm">
            Read all 120+ reviews on{" "}
            <span className="text-primary underline underline-offset-2 cursor-pointer hover:text-primary-light transition-colors">
              Google
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
