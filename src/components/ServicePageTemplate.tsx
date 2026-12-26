"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection from "@/components/AnimatedSection";
import FAQ from "@/components/FAQ";

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  features: { title: string; description: string }[];
  locations: string[];
  includes: string[];
  price: string;
  priceNote: string;
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  gradient,
  features,
  locations,
  includes,
  price,
  priceNote,
}: ServicePageProps) {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className={`pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
          <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="section-label text-white/70"
            >
              {subtitle}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="heading-xl text-white mt-4 mb-6"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-cormorant text-xl text-white/70 max-w-2xl mx-auto mb-8"
            >
              {description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get a Quote
              </a>
              <a href="/packages" className="btn-outline border-white/30 text-white hover:bg-white hover:text-charcoal">
                Compare All Packages
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 md:py-24 bg-ivory">
          <div className="max-w-6xl mx-auto section-padding">
            <AnimatedSection className="text-center mb-14">
              <h2 className="heading-md mb-4">What Makes This Special</h2>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <AnimatedSection key={feature.title} delay={i * 0.1}>
                  <div className="bg-white rounded-xl p-6 card-hover border border-champagne">
                    <h3 className="font-playfair text-lg mb-2">{feature.title}</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* What's included + pricing */}
        <section className="py-16 md:py-24 bg-champagne/30">
          <div className="max-w-4xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 gap-12">
              <AnimatedSection>
                <h2 className="heading-md mb-6">What&apos;s Included</h2>
                <ul className="space-y-3">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-charcoal/70">
                      <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="bg-white rounded-2xl p-8 card-hover border border-champagne">
                  <h3 className="font-playfair text-lg mb-1">Starting From</h3>
                  <p className="font-playfair text-3xl text-primary mb-2">{price}</p>
                  <p className="text-charcoal/50 text-sm mb-6">{priceNote}</p>

                  <h4 className="text-sm font-medium text-charcoal/40 uppercase tracking-wider mb-3">
                    Available Locations
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {locations.map((loc) => (
                      <span key={loc} className="text-xs px-3 py-1.5 rounded-full bg-champagne text-charcoal/70">
                        {loc}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full text-center"
                  >
                    Book Free Consultation
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
