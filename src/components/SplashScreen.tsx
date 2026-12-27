"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [show, setShow] = useState(true);

  const finish = useCallback(() => { setShow(false); onComplete(); }, [onComplete]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 2400),
      setTimeout(() => setPhase(3), 2900),
      setTimeout(finish, 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden"
        >
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse at 50% 40%, #152336 0%, #0D1B2A 40%, #050D16 100%)",
          }} />

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
              animate={{
                opacity: phase >= 1 ? 1 : 0,
                scale: phase >= 1 ? 1 : 0.5,
                filter: phase >= 1 ? "blur(0px)" : "blur(20px)",
              }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-20 md:-inset-28 bg-primary/10 rounded-full blur-3xl"
              />
              <div className="relative z-10">
                <span
                  className="font-playfair text-6xl md:text-8xl italic font-light"
                  style={{
                    background: "linear-gradient(135deg, #D4A853 0%, #F5ECDA 40%, #D4A853 70%, #B8923F 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  fp
                </span>
                <div className="mt-3 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="h-[1px] w-16 bg-primary/40 mb-2"
                  />
                  <span className="text-white/80 text-[11px] md:text-xs tracking-[0.4em] uppercase font-light">
                    Flawless Proposal
                  </span>
                  <span className="text-primary/50 text-[9px] md:text-[10px] tracking-[0.5em] uppercase font-light">
                    Bali
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: phase >= 1 ? 0.4 : 0, y: phase >= 1 ? 0 : 15 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="font-cormorant text-white text-sm md:text-base italic mt-10 tracking-[0.2em] text-center"
            >
              Bali&apos;s Premier Proposal Planners
            </motion.p>
          </div>

          <motion.div
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{
              clipPath: phase >= 3 ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)",
            }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-20 bg-ivory"
          />

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 0.8 }}
            onClick={finish}
            className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-30 text-white/20 text-[10px] tracking-[0.3em] uppercase hover:text-white/50 transition-colors duration-500"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
