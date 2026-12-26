"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedSection from "@/components/AnimatedSection";

const contactMethods = [
  {
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.1-1.127l-.3-.178-3.1.9.9-3.1-.178-.3A8 8 0 1112 20z" />
      </svg>
    ),
    title: "WhatsApp",
    subtitle: "Fastest response — usually within 2 hours",
    action: "Message Us Now",
    href: "https://wa.me/message/FEWKZ5ZBGMRCP1",
    color: "bg-[#25D366]",
    hoverColor: "hover:bg-[#20BD5A]",
    primary: true,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    title: "Call Us",
    subtitle: "+62 812 3456 7890",
    action: "Call Now",
    href: "tel:+6281234567890",
    color: "bg-primary",
    hoverColor: "hover:bg-primary-dark",
    primary: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    title: "Email",
    subtitle: "hello@flawlessbaliproposal.com",
    action: "Send Email",
    href: "mailto:hello@flawlessbaliproposal.com",
    color: "bg-charcoal",
    hoverColor: "hover:bg-charcoal/80",
    primary: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    title: "Instagram",
    subtitle: "@flawlessproposalbali",
    action: "Follow Us",
    href: "https://www.instagram.com/flawlessproposalbali",
    color: "bg-gradient-to-r from-purple-600 to-pink-500",
    hoverColor: "hover:from-purple-700 hover:to-pink-600",
    primary: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-charcoal via-[#2d1f1a] to-ivory relative">
          <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-label text-primary-light"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-xl text-white mt-4 mb-6"
            >
              Let&apos;s Plan Your{" "}
              <span className="text-gradient-gold italic">Perfect</span> Moment
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-cormorant text-xl text-white/60 max-w-2xl mx-auto"
            >
              Whether you have a detailed vision or just a spark of an idea,
              we&apos;re here to help. Your first consultation is always free.
            </motion.p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16 md:py-24 bg-ivory">
          <div className="max-w-5xl mx-auto section-padding">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {contactMethods.map((method, i) => (
                <AnimatedSection key={method.title} delay={i * 0.1}>
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block group"
                  >
                    <div className={`bg-white rounded-2xl p-8 card-hover border border-champagne h-full ${
                      method.primary ? "ring-2 ring-primary/20" : ""
                    }`}>
                      <div className="flex items-start gap-5">
                        <div className={`w-14 h-14 rounded-xl ${method.color} text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-playfair text-xl text-charcoal mb-1">
                            {method.title}
                          </h3>
                          <p className="text-charcoal/50 text-sm mb-4">
                            {method.subtitle}
                          </p>
                          <span className={`inline-flex items-center gap-2 text-sm font-medium ${
                            method.primary ? "text-[#25D366]" : "text-primary"
                          } group-hover:gap-3 transition-all`}>
                            {method.action}
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      {method.primary && (
                        <div className="mt-4 pt-4 border-t border-champagne">
                          <p className="text-xs text-charcoal/40">
                            💡 WhatsApp is the best way to reach us. We respond to every message within 2 hours, and most of our planning happens right in the chat.
                          </p>
                        </div>
                      )}
                    </div>
                  </a>
                </AnimatedSection>
              ))}
            </div>

            {/* Additional info */}
            <div className="grid md:grid-cols-3 gap-8">
              <AnimatedSection delay={0.1}>
                <div className="text-center p-6">
                  <div className="text-3xl mb-3">🕐</div>
                  <h4 className="font-playfair text-lg mb-2">Response Time</h4>
                  <p className="text-charcoal/60 text-sm">
                    We reply within 2 hours during Bali business hours (9am–9pm WITA, GMT+8).
                    Messages received outside hours are answered first thing.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="text-center p-6">
                  <div className="text-3xl mb-3">🌏</div>
                  <h4 className="font-playfair text-lg mb-2">Planning From Abroad</h4>
                  <p className="text-charcoal/60 text-sm">
                    90% of our clients plan from overseas. We work across time zones
                    and can schedule video calls at a time that suits you.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="text-center p-6">
                  <div className="text-3xl mb-3">🆓</div>
                  <h4 className="font-playfair text-lg mb-2">Free Consultation</h4>
                  <p className="text-charcoal/60 text-sm">
                    Your first 30-minute video consultation is completely free.
                    No pressure, no commitment — just a conversation about your dream proposal.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Map placeholder */}
            <AnimatedSection delay={0.2} className="mt-16">
              <div className="bg-gradient-to-br from-primary/10 via-champagne to-primary/5 rounded-2xl p-12 text-center">
                <h3 className="font-playfair text-2xl mb-3">Based in Bali, Indonesia</h3>
                <p className="text-charcoal/50 max-w-lg mx-auto text-sm leading-relaxed">
                  Our team is based across Bali — from Seminyak to Ubud to Uluwatu.
                  We know every venue, every sunset spot, and every hidden gem on this island.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-primary text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  Bali, Indonesia
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
