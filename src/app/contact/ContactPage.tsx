"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/SmoothScroll";

const contactMethods = [
  {
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.1-1.127l-.3-.178-3.1.9.9-3.1-.178-.3A8 8 0 1112 20z" />
      </svg>
    ),
    title: "WhatsApp",
    subtitle: "Fastest response — usually within 2 hours",
    action: "Message Us Now",
    href: "https://wa.me/message/FEWKZ5ZBGMRCP1",
    highlight: true,
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    title: "Email",
    subtitle: "hello@flawlessbaliproposal.com",
    action: "Send Email",
    href: "mailto:hello@flawlessbaliproposal.com",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    title: "Instagram",
    subtitle: "@flawless_proposalbali",
    action: "Follow Us",
    href: "https://www.instagram.com/flawless_proposalbali",
    highlight: false,
  },
];

const faqs = [
  { q: "How far in advance should I book?", a: "We recommend 2-4 weeks minimum, but we've pulled off proposals in as little as 48 hours. The earlier you reach out, the more venue options we'll have." },
  { q: "Can I plan everything from overseas?", a: "Absolutely. 90% of our clients plan from abroad. We handle everything via WhatsApp and can schedule video calls across time zones." },
  { q: "What if it rains?", a: "Every proposal has a weather contingency plan. We monitor forecasts closely and have beautiful covered backup locations for every setting." },
  { q: "Do you coordinate with the photographer?", a: "Yes. We position the photographer discreetly before you arrive so they capture the genuine surprise. You'll receive edited photos within 48 hours." },
];

export default function ContactPage() {
  const faqRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true, amount: 0.2 });

  return (
    <SmoothScroll>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy-700 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.8) 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
          <div className="max-w-4xl mx-auto section-padding text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-xs tracking-[0.3em] uppercase font-semibold"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-playfair text-4xl md:text-6xl text-white mt-4 mb-6"
            >
              Let&apos;s Plan Your{" "}
              <span className="text-gradient-gold italic">Perfect</span> Moment
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-cormorant text-xl text-white/50 max-w-2xl mx-auto italic"
            >
              Whether you have a detailed vision or just a spark of an idea,
              we&apos;re here to help. Your first consultation is always free.
            </motion.p>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-ivory">
          <div className="max-w-5xl mx-auto section-padding">
            <div className="grid md:grid-cols-3 gap-6 mb-20">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.title}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group block"
                >
                  <div className={`p-8 h-full border transition-all ${
                    method.highlight
                      ? "bg-navy-700 border-navy-700 text-white"
                      : "bg-white border-navy-700/5 hover:border-primary/20"
                  }`}>
                    <div className={`w-12 h-12 flex items-center justify-center mb-6 ${
                      method.highlight ? "text-primary" : "text-navy-700"
                    }`}>
                      {method.icon}
                    </div>
                    <h3 className={`font-playfair text-xl mb-1 ${method.highlight ? "text-white" : "text-navy-700"}`}>
                      {method.title}
                    </h3>
                    <p className={`text-sm mb-6 ${method.highlight ? "text-white/40" : "text-navy-200"}`}>
                      {method.subtitle}
                    </p>
                    <span className={`inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all ${
                      method.highlight ? "text-primary" : "text-primary"
                    }`}>
                      {method.action}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-10 mb-20">
              {[
                { label: "Response Time", text: "We reply within 2 hours during Bali business hours (9am-9pm WITA, GMT+8). Messages received outside hours are answered first thing." },
                { label: "Planning From Abroad", text: "90% of our clients plan from overseas. We work across time zones and can schedule video calls at a time that suits you." },
                { label: "Free Consultation", text: "Your first 30-minute video consultation is completely free. No pressure, no commitment — just a conversation about your dream proposal." },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-8 h-[2px] bg-primary mx-auto mb-5" />
                  <h4 className="font-playfair text-lg text-navy-700 mb-2">{item.label}</h4>
                  <p className="text-navy-200 text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <div ref={faqRef}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                className="text-center mb-10"
              >
                <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">FAQ</span>
                <h2 className="font-playfair text-3xl text-navy-700 mt-3">Common Questions</h2>
              </motion.div>
              <div className="max-w-3xl mx-auto space-y-4">
                {faqs.map((faq, i) => (
                  <motion.details
                    key={faq.q}
                    initial={{ opacity: 0, y: 20 }}
                    animate={faqInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.08 }}
                    className="group bg-white border border-navy-700/5 p-6"
                  >
                    <summary className="flex items-center justify-between cursor-pointer list-none font-playfair text-navy-700">
                      {faq.q}
                      <svg className="w-5 h-5 text-primary shrink-0 group-open:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </summary>
                    <p className="mt-4 text-navy-200 text-sm leading-relaxed">{faq.a}</p>
                  </motion.details>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 bg-navy-700 p-10 md:p-14 text-center"
            >
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Location</span>
              <h3 className="font-playfair text-2xl text-white mt-3 mb-3">Based in Bali, Indonesia</h3>
              <p className="text-white/40 max-w-lg mx-auto text-sm leading-relaxed">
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
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </SmoothScroll>
  );
}
