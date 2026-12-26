"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Beach Proposal",
    location: "Seminyak · Melasti · Sanur",
    description: "Golden sand beneath your feet, waves as your soundtrack. Our beach setups feature pampas grass arches, rose petal pathways, and candles that catch the sunset.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    href: "/beach-proposal-bali",
    features: ["Sunset timing", "Professional photography", "Floral styling"],
  },
  {
    title: "Cliff Proposal",
    location: "Uluwatu · Balangan · Gunung Payung",
    description: "Dramatic ocean panoramas from Bali's most iconic cliffside venues. Private terraces, infinity views, and that unforgettable moment above the clouds.",
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80",
    href: "/uluwatu-cliff-proposal",
    features: ["Private venues", "Ocean panorama", "Floral decoration"],
  },
  {
    title: "Villa Proposal",
    location: "Your Private Villa",
    description: "Transform your private Bali villa into a romantic paradise. We style your space with flowers, candles, and a dinner setup while you're out exploring.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    href: "/villa-proposal-bali",
    features: ["Total privacy", "Custom styling", "Dinner included"],
  },
  {
    title: "Waterfall Proposal",
    location: "Ubud · Munduk · Sekumpul",
    description: "Surrounded by lush jungle and cascading water. The most magical, hidden-gem locations in Bali for an adventure proposal.",
    image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&q=80",
    href: "/waterfall-proposal-bali",
    features: ["Hidden locations", "Adventure setup", "Jungle backdrop"],
  },
  {
    title: "Dinner Proposal",
    location: "Jimbaran · Seminyak · Ubud",
    description: "An intimate candlelit dinner under the stars. Our team decorates the table, coordinates with the chef, and signals your photographer at the perfect moment.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    href: "/dinner-proposal-bali",
    features: ["Private dining", "Candlelight ambiance", "Chef coordination"],
  },
  {
    title: "Custom Proposal",
    location: "Anywhere in Bali",
    description: "Fireworks over the ocean? A helicopter surprise? A proposal during a traditional Balinese ceremony? If you can dream it, we can make it happen.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
    href: "/custom-proposal-bali",
    features: ["Unlimited creativity", "Full coordination", "Any location"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="services" className="py-24 md:py-36 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">What We Do</span>
          <h2 className="heading-lg mt-4 mb-6 text-navy-700">
            Choose Your{" "}
            <span className="text-gradient-gold italic">Proposal</span> Style
          </h2>
          <p className="body-lg text-navy-200 max-w-2xl mx-auto">
            Six unique ways to pop the question in paradise. Each package
            includes styling, coordination, and our team on-site.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link href={service.href} className="block group">
                <div className="relative overflow-hidden card-hover bg-white">
                  <div className="relative h-[280px] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-700/80 via-navy-700/20 to-transparent" />

                    <div className="absolute top-4 right-4 w-10 h-10 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-2">
                      <svg className="w-5 h-5 text-navy-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-playfair text-2xl text-white mb-1 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-white/50 text-sm font-medium tracking-wide">
                        {service.location}
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-navy-300 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="text-xs px-3 py-1 bg-navy-700/5 text-navy-400 font-medium tracking-wide"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <p className="text-navy-200 mb-4 font-cormorant text-lg italic">
            Not sure which package is right? We&apos;ll help you decide.
          </p>
          <a
            href="https://wa.me/message/FEWKZ5ZBGMRCP1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            Chat with Us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
