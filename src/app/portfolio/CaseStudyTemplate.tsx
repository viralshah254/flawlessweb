"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface CaseStudyProps {
  couple: string;
  location: string;
  type: string;
  date: string;
  heroImage: string;
  gallery: string[];
  story: string;
  challenge: string;
  solution: string;
  result: string;
}

export default function CaseStudy({
  couple,
  location,
  type,
  date,
  heroImage,
  gallery,
  story,
  challenge,
  solution,
  result,
}: CaseStudyProps) {
  return (
    <SmoothScroll>
      <Header />
      <main>
        <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
          <Image
            src={heroImage}
            alt={`${couple} — ${type} in ${location}`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-700 via-navy-700/40 to-transparent" />
          <div className="relative z-10 section-padding pb-12 md:pb-16 w-full max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-white/60 text-xs uppercase tracking-[0.2em] mb-4 hover:text-primary transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Back to Portfolio
              </Link>
              <h1 className="font-playfair text-3xl md:text-5xl text-white mb-3">
                {couple}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {location}
                </span>
                <span className="text-primary/40">|</span>
                <span>{type}</span>
                <span className="text-primary/40">|</span>
                <span>{date}</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-ivory">
          <div className="max-w-3xl mx-auto section-padding">
            <AnimatedSection>
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">The Story</span>
              <h2 className="font-playfair text-2xl md:text-3xl text-navy-700 mt-3 mb-6">
                How It <span className="italic text-primary">Happened</span>
              </h2>
              <p className="text-navy-200 leading-relaxed">{story}</p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 gap-12">
              <AnimatedSection>
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">The Challenge</span>
                <h3 className="font-playfair text-xl md:text-2xl text-navy-700 mt-3 mb-4">
                  What We <span className="italic text-primary">Solved</span>
                </h3>
                <p className="text-navy-200 leading-relaxed text-sm">{challenge}</p>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">The Solution</span>
                <h3 className="font-playfair text-xl md:text-2xl text-navy-700 mt-3 mb-4">
                  How We <span className="italic text-primary">Did It</span>
                </h3>
                <p className="text-navy-200 leading-relaxed text-sm">{solution}</p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {gallery.length > 0 && (
          <section className="py-16 md:py-24 bg-stone">
            <div className="max-w-6xl mx-auto section-padding">
              <AnimatedSection>
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Gallery</span>
                <h2 className="font-playfair text-2xl md:text-3xl text-navy-700 mt-3 mb-10">
                  The <span className="italic text-primary">Moments</span>
                </h2>
              </AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {gallery.map((img, i) => (
                  <AnimatedSection key={i} delay={i * 0.1}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={img}
                        alt={`${couple} proposal gallery photo ${i + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-16 md:py-24 bg-ivory">
          <div className="max-w-3xl mx-auto section-padding text-center">
            <AnimatedSection>
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">The Result</span>
              <h2 className="font-playfair text-2xl md:text-3xl text-navy-700 mt-3 mb-6">
                She Said <span className="italic text-primary">Yes</span>
              </h2>
              <p className="text-navy-200 leading-relaxed mb-10">{result}</p>
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-navy-700 px-10 py-4 text-sm uppercase tracking-[0.2em] font-semibold hover:bg-primary-light transition-colors"
              >
                Plan Your Proposal
              </a>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
