"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const journeySteps = [
  { text: "Dream", icon: "✨" },
  { text: "Plan", icon: "📋" },
  { text: "Surprise", icon: "💍" },
  { text: "Forever", icon: "💕" },
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0); // 0: logo, 1-4: journey steps, 5: exit
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 1600),
      setTimeout(() => setPhase(3), 2400),
      setTimeout(() => setPhase(4), 3200),
      setTimeout(() => setPhase(5), 4200),
      setTimeout(() => {
        setShow(false);
        onComplete();
      }, 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ivory overflow-hidden"
        >
          {/* Animated background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.3, 0],
                  scale: [0, 1, 0.5],
                  x: [0, (Math.random() - 0.5) * 200],
                  y: [0, (Math.random() - 0.5) * 200],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 2,
                  repeat: 1,
                }}
                className="absolute rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${4 + Math.random() * 8}px`,
                  height: `${4 + Math.random() * 8}px`,
                  background: `rgba(200, 149, 108, ${0.2 + Math.random() * 0.3})`,
                }}
              />
            ))}
          </div>

          {/* Expanding golden circle */}
          <motion.div
            initial={{ scale: 0, opacity: 0.3 }}
            animate={{ scale: phase >= 5 ? 30 : 0, opacity: phase >= 5 ? 0 : 0.3 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute w-20 h-20 rounded-full bg-primary/20"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase >= 0 ? 1 : 0, scale: phase >= 0 ? 1 : 0.8 }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
              className="mb-8"
            >
              <Image
                src="/images/logo-hires.png"
                alt="Flawless Proposal Bali"
                width={180}
                height={120}
                className="w-36 md:w-44"
                priority
              />
            </motion.div>

            {/* Journey steps */}
            <div className="flex items-center gap-2 md:gap-4 mb-8">
              {journeySteps.map((step, i) => (
                <div key={step.text} className="flex items-center gap-2 md:gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{
                      opacity: phase > i ? 1 : 0,
                      y: phase > i ? 0 : 20,
                      scale: phase > i ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex flex-col items-center"
                  >
                    <motion.span
                      animate={{ scale: phase === i + 1 ? [1, 1.2, 1] : 1 }}
                      transition={{ duration: 0.4 }}
                      className="text-2xl md:text-3xl mb-1"
                    >
                      {step.icon}
                    </motion.span>
                    <span className="text-xs md:text-sm font-medium text-charcoal/70 tracking-wider uppercase">
                      {step.text}
                    </span>
                  </motion.div>

                  {/* Connector line */}
                  {i < journeySteps.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: phase > i + 1 ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="w-8 md:w-16 h-[2px] bg-gradient-to-r from-primary/60 to-primary/30 origin-left"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 4 ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className="font-cormorant text-lg md:text-xl text-charcoal/50 italic"
            >
              Creating unforgettable moments in Bali
            </motion.p>

            {/* Loading bar */}
            <motion.div className="w-48 h-[2px] bg-charcoal/10 rounded-full mt-6 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${Math.min(phase * 25, 100)}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full bg-primary rounded-full"
              />
            </motion.div>
          </div>

          {/* Skip button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            onClick={() => { setShow(false); onComplete(); }}
            className="absolute bottom-8 right-8 text-charcoal/30 text-xs tracking-wider uppercase hover:text-charcoal/60 transition-colors"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
