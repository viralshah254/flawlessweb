"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking 2–4 weeks before your Bali trip. For peak season (June–September and December–January), 4–6 weeks is ideal. That said, we've pulled off incredible proposals with just 48 hours' notice — reach out and we'll make it work.",
  },
  {
    q: "How much does a proposal in Bali cost?",
    a: "Our packages start from IDR 5,000,000 (approximately USD $315) for an intimate beach setup and go up depending on venue, styling, photography, and special additions like fireworks or musicians. We'll always give you a clear quote before you commit.",
  },
  {
    q: "Can you plan everything if I'm overseas?",
    a: "Absolutely — most of our clients plan from abroad. We work entirely via WhatsApp and video calls. You'll approve every detail before you fly in, and our team handles everything on the ground in Bali.",
  },
  {
    q: "Is photography and videography included?",
    a: "Professional photography is included in most packages. Videography (including drone footage) is available as an add-on. We work with Bali's best proposal photographers who specialise in discreet, candid shooting.",
  },
  {
    q: "What if it rains?",
    a: "Bali is tropical, so we always have a backup plan. For beach proposals, we can move to a covered clifftop venue or private villa. We monitor weather closely on the day and will suggest timing changes to keep everything perfect.",
  },
  {
    q: "Can you help me choose the right location?",
    a: "That's what we do best. During our free consultation, we'll ask about your partner's personality, your relationship, and what kind of moment you want. Then we'll recommend the ideal setting — whether that's a dramatic cliff, a secluded beach, or a private villa.",
  },
  {
    q: "Do you also plan weddings?",
    a: "Yes! Many couples who propose with us come back for the wedding. We coordinate elopements for two, intimate weddings for 20 guests, and larger celebrations for up to 80 guests at venues across Bali.",
  },
  {
    q: "How do I keep it a surprise?",
    a: "We're experts at this. We'll help you create a believable cover story, coordinate with your hotel, and use a private WhatsApp group so nothing appears on shared devices. On the day, we guide your partner to the spot with a natural-feeling excuse.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-charcoal/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-6 flex items-start justify-between gap-4 text-left group"
      >
        <span className="font-playfair text-lg md:text-xl text-charcoal group-hover:text-primary transition-colors">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-8 h-8 rounded-full bg-champagne flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-charcoal/60 leading-relaxed max-w-3xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-ivory" ref={ref}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="section-label">Questions</span>
          <h2 className="heading-lg mt-4 mb-6">
            Frequently Asked{" "}
            <span className="text-gradient-gold italic">Questions</span>
          </h2>
        </motion.div>

        {isInView && (
          <div>
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-charcoal/50 mb-4 font-cormorant text-lg italic">
            Still have questions? We love to chat.
          </p>
          <a
            href="https://wa.me/message/FEWKZ5ZBGMRCP1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            Ask Us Anything on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
