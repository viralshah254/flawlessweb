"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

function Counter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 120, suffix: "+", label: "Proposals Planned", icon: "💍" },
  { value: 5, suffix: ".0", label: "Google Rating", icon: "⭐" },
  { value: 100, suffix: "%", label: "Success Rate", icon: "✨" },
  { value: 6, suffix: "+", label: "Years Experience", icon: "🌺" },
];

export default function Stats() {
  return (
    <section className="relative -mt-1 py-16 md:py-20 bg-ivory">
      <div className="max-w-6xl mx-auto section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm md:text-base text-charcoal/60 font-medium tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
