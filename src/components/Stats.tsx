"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

function Counter({ end, suffix = "", decimals = 0, duration = 2000 }: { end: number; suffix?: string; decimals?: number; duration?: number }) {
  const [count, setCount] = useState(end);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView || hasAnimated) return;
    setCount(0);
    setHasAnimated(true);
    const target = end;
    const steps = duration / 16;
    let current = 0;
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = Math.min(frame / steps, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = target * eased;
      if (progress >= 1) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, decimals, duration, hasAnimated]);

  return <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : count}{suffix}</span>;
}

const stats = [
  { value: 120, suffix: "+", label: "Proposals Planned", decimals: 0 },
  { value: 5, suffix: "", label: "Google Rating", decimals: 1 },
  { value: 100, suffix: "%", label: "Success Rate", decimals: 0 },
  { value: 6, suffix: "+", label: "Years Experience", decimals: 0 },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section className="relative py-24 md:py-28 bg-navy-700 overflow-hidden" ref={ref}>
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(212,168,83,0.8) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </motion.div>

      <div className="max-w-6xl mx-auto section-padding relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-center group"
            >
              <div className="relative inline-block">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                  className="absolute -bottom-2 left-0 right-0 h-[1px] bg-primary/20 origin-left"
                />
                <div className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-4">
                  <Counter end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
              </div>
              <div className="text-[11px] text-white/35 font-medium tracking-[0.2em] uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
