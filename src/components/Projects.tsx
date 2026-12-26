"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: 1,
    couple: "Chirag & Partner",
    location: "Sanur Beach",
    type: "Beach Proposal",
    description: "A sunrise beach proposal with a floral arch facing the ocean, captured by our team at Sanur.",
    gradient: "from-orange-400/90 to-amber-600/90",
    month: "January 2025",
  },
  {
    id: 2,
    couple: "Daniel & Partner",
    location: "Melasti Beach",
    type: "Beach Proposal",
    description: "Golden hour on Melasti's dramatic cliff-backed beach. Rose petals, candles, and the Indian Ocean as witness.",
    gradient: "from-rose-400/90 to-pink-600/90",
    month: "January 2025",
  },
  {
    id: 3,
    couple: "Jordan & Partner",
    location: "Gunung Payung",
    type: "Cliff Proposal",
    description: "A secluded clifftop above one of Bali's hidden beaches. Pampas grass, tropical flowers, and a secret photographer.",
    gradient: "from-blue-400/90 to-indigo-600/90",
    month: "January 2025",
  },
  {
    id: 4,
    couple: "Gopal & Partner",
    location: "Balangan Cliff",
    type: "Cliff Proposal",
    description: "Dramatic Balangan cliffs at sunset. We coordinated the entire setup while the couple enjoyed a spa day nearby.",
    gradient: "from-purple-400/90 to-violet-600/90",
    month: "January 2025",
  },
  {
    id: 5,
    couple: "Baris & Partner",
    location: "Melasti Beach",
    type: "Beach Proposal",
    description: "An intimate sunset proposal with a custom neon sign, tropical florals, and a private dining setup on the sand.",
    gradient: "from-teal-400/90 to-emerald-600/90",
    month: "January 2025",
  },
  {
    id: 6,
    couple: "Thomas & Partner",
    location: "Seminyak",
    type: "Beach Proposal",
    description: "Seminyak beach at golden hour with a boho-chic canopy, flowing fabrics, and carefully hidden photographers.",
    gradient: "from-amber-400/90 to-orange-600/90",
    month: "January 2025",
  },
];

const filters = ["All", "Beach Proposal", "Cliff Proposal"];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-champagne/50" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="section-label">Our Work</span>
          <h2 className="heading-lg mt-4 mb-6">
            Real Proposals Planned by{" "}
            <span className="text-gradient-gold italic">Our Team</span>
          </h2>
          <p className="body-lg text-charcoal/60 max-w-2xl mx-auto">
            Every proposal has its own story. Here are some of the magical moments
            we&apos;ve helped create for couples from around the world.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === f
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-white text-charcoal/60 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden card-hover">
                  {/* Image placeholder with gradient */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Decorative pattern */}
                    <div className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: "24px 24px",
                      }}
                    />

                    {/* Center icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <svg className="w-8 h-8 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </div>
                    </div>

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                          {project.type}
                        </span>
                        <span className="text-xs text-white/60">{project.month}</span>
                      </div>
                      <h3 className="font-playfair text-xl text-white mb-1">
                        {project.couple}
                      </h3>
                      <p className="text-white/60 text-sm flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {project.location}
                      </p>
                    </div>
                  </div>

                  {/* Info bar */}
                  <div className="p-5 bg-white">
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-14"
        >
          <a href="#contact" className="btn-primary">
            Start Planning Your Proposal
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
