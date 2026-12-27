"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQ from "@/components/FAQ";
import SmoothScroll from "@/components/SmoothScroll";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  features: { title: string; description: string }[];
  locations: string[];
  includes: string[];
  packagesHref?: string;
  faqs?: { q: string; a: string }[];
}

function AnimatedSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  heroImage,
  features,
  locations,
  includes,
  packagesHref = "/packages",
  faqs = [],
}: ServicePageProps) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]);

  return (
    <SmoothScroll>
      <Header />
      <main>
        <section ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
          <motion.div className="absolute inset-0 -inset-y-10" style={{ y: imageY, scale: imageScale }}>
            <Image
              src={heroImage}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-700 via-navy-700/40 to-navy-700/20" />
          <div className="relative z-10 max-w-4xl mx-auto section-padding pb-16 md:pb-20 w-full">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-xs tracking-[0.3em] uppercase font-semibold"
            >
              {subtitle}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-5 leading-tight"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-cormorant text-lg md:text-xl text-white/70 max-w-2xl mb-8 italic"
            >
              {description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-navy-700 px-8 py-4 text-sm uppercase tracking-[0.15em] font-semibold text-center hover:bg-primary-light transition-colors"
              >
                Get a Quote
              </a>
              <a
                href={packagesHref}
                className="border border-white/30 text-white px-8 py-4 text-sm uppercase tracking-[0.15em] font-semibold text-center hover:border-primary hover:text-primary transition-colors"
              >
                Compare All Packages
              </a>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-ivory">
          <div className="max-w-6xl mx-auto section-padding">
            <AnimatedSection className="text-center mb-14">
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Details</span>
              <h2 className="font-playfair text-3xl md:text-4xl text-navy-700 mt-3">
                What Makes This <span className="text-gradient-gold italic">Special</span>
              </h2>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <AnimatedSection key={feature.title} delay={i * 0.08}>
                  <div className="bg-white p-7 border border-navy-700/5 hover:border-primary/20 transition-colors group">
                    <div className="w-8 h-[2px] bg-primary mb-5 group-hover:w-12 transition-all" />
                    <h3 className="font-playfair text-lg text-navy-700 mb-2">{feature.title}</h3>
                    <p className="text-navy-300 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-stone/30">
          <div className="max-w-4xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 gap-12">
              <AnimatedSection>
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Package</span>
                <h2 className="font-playfair text-3xl text-navy-700 mt-3 mb-8">What&apos;s Included</h2>
                <ul className="space-y-4">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-300">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="bg-white p-8 border border-navy-700/5">
                  <h4 className="text-xs font-semibold text-navy-200 uppercase tracking-[0.2em] mb-3">
                    Available Locations
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {locations.map((loc) => (
                      <span key={loc} className="text-xs px-3 py-1.5 bg-navy-700/5 text-navy-300">
                        {loc}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-primary text-navy-700 px-8 py-4 text-sm uppercase tracking-[0.15em] font-semibold text-center hover:bg-primary-light transition-colors w-full"
                  >
                    Book Free Consultation
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {faqs.length > 0 && (
          <section className="py-20 md:py-28 bg-ivory">
            <div className="max-w-3xl mx-auto section-padding">
              <AnimatedSection>
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">FAQ</span>
                <h2 className="font-playfair text-3xl md:text-4xl text-navy-700 mt-3 mb-10">
                  Frequently Asked <span className="italic text-primary">Questions</span>
                </h2>
              </AnimatedSection>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <AnimatedSection key={i} delay={i * 0.05}>
                    <div className="bg-white p-6 md:p-8 border border-navy-700/5">
                      <h3 className="font-playfair text-lg text-navy-700 mb-3">{faq.q}</h3>
                      <p className="text-navy-200 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: { "@type": "Answer", text: faq.a },
                  })),
                }),
              }}
            />
          </section>
        )}

        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
