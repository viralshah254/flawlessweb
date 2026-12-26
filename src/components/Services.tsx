"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const services = [
  {
    title: "Beach Proposal",
    location: "Seminyak · Melasti · Sanur",
    description:
      "Golden sand beneath your feet, waves as your soundtrack. Our beach setups feature pampas grass arches, rose petal pathways, and candles that catch the sunset.",
    gradient: "from-amber-900/80 via-amber-800/60 to-orange-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    href: "/beach-proposal-bali",
    features: ["Sunset timing", "Professional photography", "Floral styling"],
  },
  {
    title: "Cliff Proposal",
    location: "Uluwatu · Balangan · Gunung Payung",
    description:
      "Dramatic ocean panoramas from Bali's most iconic cliffside venues. Private terraces, infinity views, and that unforgettable moment above the clouds.",
    gradient: "from-slate-900/80 via-blue-900/60 to-indigo-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5a1.5 1.5 0 001.5 1.5z" />
      </svg>
    ),
    href: "/uluwatu-cliff-proposal",
    features: ["Private venues", "Ocean panorama", "Floral decoration"],
  },
  {
    title: "Villa Proposal",
    location: "Your Private Villa",
    description:
      "Transform your private Bali villa into a romantic paradise. We style your space with flowers, candles, and a dinner setup while you're out exploring.",
    gradient: "from-emerald-900/80 via-teal-900/60 to-green-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
    href: "/villa-proposal-bali",
    features: ["Total privacy", "Custom styling", "Dinner included"],
  },
  {
    title: "Waterfall Proposal",
    location: "Ubud · Munduk · Sekumpul",
    description:
      "Surrounded by lush jungle and cascading water. The most magical, hidden-gem locations in Bali for an adventure proposal your partner will never see coming.",
    gradient: "from-cyan-900/80 via-teal-800/60 to-emerald-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M14.25 3.104v5.714c0 .597.237 1.17.659 1.591L19 14.5" />
      </svg>
    ),
    href: "/waterfall-proposal-bali",
    features: ["Hidden locations", "Adventure setup", "Jungle backdrop"],
  },
  {
    title: "Dinner Proposal",
    location: "Jimbaran · Seminyak · Ubud",
    description:
      "An intimate candlelit dinner under the stars. Our team decorates the table, coordinates with the chef, and signals your photographer at the perfect moment.",
    gradient: "from-rose-900/80 via-pink-900/60 to-purple-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
    href: "/dinner-proposal-bali",
    features: ["Private dining", "Candlelight ambiance", "Chef coordination"],
  },
  {
    title: "Custom Proposal",
    location: "Anywhere in Bali",
    description:
      "Fireworks over the ocean? A helicopter surprise? A proposal during a traditional Balinese ceremony? If you can dream it, we can make it happen.",
    gradient: "from-violet-900/80 via-purple-900/60 to-fuchsia-900/80",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    href: "/custom-proposal-bali",
    features: ["Unlimited creativity", "Full coordination", "Any location"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="services" className="py-20 md:py-32 bg-ivory" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">What We Do</span>
          <h2 className="heading-lg mt-4 mb-6">
            Explore Our Bali{" "}
            <span className="text-gradient-gold italic">Proposal</span> Packages
          </h2>
          <p className="body-lg text-charcoal/60 max-w-2xl mx-auto">
            Six unique ways to pop the question in paradise. Each package
            includes styling, coordination, and our team on-site to ensure
            every detail is flawless.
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
                <div className="relative rounded-2xl overflow-hidden h-[380px] md:h-[420px] card-hover">
                  {/* Gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Decorative circles */}
                  <div className="absolute top-6 right-6 w-20 h-20 rounded-full border border-white/10 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-10 right-10 w-12 h-12 rounded-full border border-white/5 group-hover:scale-125 transition-transform duration-700 delay-100" />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="text-white/80 mb-4 group-hover:scale-110 transition-transform duration-500 origin-bottom-left">
                      {service.icon}
                    </div>
                    <h3 className="font-playfair text-2xl md:text-3xl text-white mb-2 group-hover:text-primary-light transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-white/50 text-sm mb-3 font-medium tracking-wide">
                      {service.location}
                    </p>
                    <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 backdrop-blur-sm"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    {/* Arrow */}
                    <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-charcoal/50 mb-4 font-cormorant text-lg italic">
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
