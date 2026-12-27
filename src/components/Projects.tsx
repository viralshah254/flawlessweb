"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    couple: "Chirag & Partner",
    location: "Sanur Beach",
    type: "Beach",
    description: "A sunrise beach proposal with a floral arch facing the ocean, captured by our team at Sanur.",
    image: "/images/proposals/beach-arch.jpg",
    month: "July 2026",
    slug: "chirag-sanur-beach-proposal",
  },
  {
    id: 2,
    couple: "Daniel & Partner",
    location: "Batu Belig Beach",
    type: "Beach",
    description: "Golden hour on Batu Belig with MARRY ME marquee lights, red roses, candles, and the Indian Ocean as witness.",
    image: "/images/proposals/beach-wide.jpg",
    month: "July 2026",
    slug: "daniel-batu-belig-proposal",
  },
  {
    id: 3,
    couple: "Jordan & Partner",
    location: "Gunung Payung",
    type: "Cliff",
    description: "A secluded clifftop above one of Bali's hidden beaches. Pampas grass, tropical flowers, and a secret photographer.",
    image: "/images/proposals/site-cliff.jpg",
    month: "June 2026",
    slug: "jordan-gunung-payung-proposal",
  },
  {
    id: 4,
    couple: "Gopal & Partner",
    location: "Balangan Cliff",
    type: "Cliff",
    description: "Dramatic Balangan cliffs at sunset. We coordinated the entire setup while the couple enjoyed a spa day.",
    image: "/images/proposals/gallery-05.jpg",
    month: "May 2026",
    slug: "gopal-balangan-cliff-proposal",
  },
  {
    id: 5,
    couple: "Baris & Partner",
    location: "Batu Belig Beach",
    type: "Beach",
    description: "A pink heart-shaped floral arch on the beach with candles and rose petals — pure magic at golden hour.",
    image: "/images/proposals/gallery-07.jpg",
    month: "July 2026",
    slug: "baris-batu-belig-proposal",
  },
  {
    id: 6,
    couple: "Thomas & Partner",
    location: "Batu Belig",
    type: "Beach",
    description: "A spectacular night proposal with fireworks, red rose heart arch, and candles under the stars.",
    image: "/images/proposals/gallery-06.jpg",
    month: "July 2026",
    slug: "thomas-batu-belig-proposal",
  },
];

const filters = ["All", "Beach", "Cliff"];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-stone/30" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-18"
        >
          <span className="section-label">Our Work</span>
          <h2 className="heading-lg mt-4 mb-6 text-navy-700">
            Real Proposals We&apos;ve{" "}
            <span className="text-gradient-gold italic">Planned</span>
          </h2>
          <p className="body-lg text-navy-200 max-w-2xl mx-auto">
            Every proposal has its own story. Here are some moments
            we&apos;ve helped create for clients from around the world.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                active === f
                  ? "bg-navy-700 text-primary"
                  : "bg-white text-navy-300 hover:bg-navy-700/5 hover:text-navy-700"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group cursor-pointer"
              >
                <Link href={`/portfolio/${project.slug}`} className="block relative overflow-hidden card-hover bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.couple} proposal at ${project.location}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-700/80 via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-3 py-1 bg-primary text-navy-700 font-semibold tracking-wider uppercase">
                          {project.type}
                        </span>
                        <span className="text-xs text-white/50">{project.month}</span>
                      </div>
                      <h3 className="font-playfair text-xl text-white mb-1">
                        {project.couple}
                      </h3>
                      <p className="text-white/50 text-sm flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {project.location}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 bg-white">
                    <p className="text-navy-300 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </Link>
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
          <a
            href="https://wa.me/message/FEWKZ5ZBGMRCP1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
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
