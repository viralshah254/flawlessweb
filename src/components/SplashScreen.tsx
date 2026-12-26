"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  size: number; opacity: number; color: string;
  life: number; maxLife: number; trail: { x: number; y: number; opacity: number }[];
}

function CinematicCanvas({ phase, intensity }: { phase: number; intensity: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const raf = useRef(0);
  const time = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";

    const golden = ["#D4A853", "#E5C57A", "#B8923F", "#F5ECDA", "#FFD700", "#C4963A"];

    for (let i = 0; i < 35; i++) {
      particles.current.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.3 - Math.random() * 0.5,
        size: Math.random() * 1.5 + 0.5,
        opacity: 0,
        color: golden[Math.floor(Math.random() * golden.length)],
        life: 999, maxLife: 999,
        trail: [],
      });
    }

    const draw = () => {
      time.current += 0.016;
      ctx.clearRect(0, 0, w, h);

      particles.current.forEach(p => {
        const drift = Math.sin(time.current * 0.8 + p.y * 0.008) * 0.3;
        const wave = Math.cos(time.current * 0.3 + p.x * 0.005) * 0.15;
        p.x += p.vx + drift;
        p.y += p.vy + wave;

        const targetOpacity = 0.15 + Math.sin(time.current * 1.5 + p.x * 0.01) * 0.15;
        p.opacity += (targetOpacity - p.opacity) * 0.05;

        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        p.trail.unshift({ x: p.x, y: p.y, opacity: p.opacity });
        if (p.trail.length > 6) p.trail.pop();

        p.trail.forEach((t, ti) => {
          const a = t.opacity * (1 - ti / 6) * 0.3;
          if (a > 0.01) {
            ctx.beginPath();
            ctx.arc(t.x, t.y, p.size * (1 - ti * 0.1), 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = a;
            ctx.fill();
          }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      const burstParticles = particles.current.filter(p => p.maxLife < 500);
      burstParticles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.015;
        p.vx *= 0.995;
        p.life--;
        const progress = p.life / p.maxLife;
        const s = p.size * (0.3 + progress * 0.7);
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = progress * 0.8;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      particles.current = particles.current.filter(p => p.maxLife >= 500 || p.life > 0);
      ctx.globalAlpha = 1;
      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    if (intensity <= 0) return;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const golden = ["#D4A853", "#E5C57A", "#B8923F", "#F5ECDA", "#FFD700", "#FFFFFF"];

    for (let ring = 0; ring < 4; ring++) {
      setTimeout(() => {
        const count = 40 + ring * 20;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + ring * 0.5;
          const speed = 1.5 + Math.random() * 5 + ring * 1.5;
          particles.current.push({
            x: cx, y: cy,
            vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.4),
            vy: Math.sin(angle) * speed * (0.6 + Math.random() * 0.4),
            size: 1 + Math.random() * 3,
            opacity: 1,
            color: golden[Math.floor(Math.random() * golden.length)],
            life: 80 + Math.random() * 60,
            maxLife: 140,
            trail: [],
          });
        }
      }, ring * 80);
    }
  }, [intensity]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}

const journey = [
  { word: "Dream", sub: "It begins with a feeling" },
  { word: "Discover", sub: "You find us" },
  { word: "Design", sub: "We craft the moment" },
  { word: "Surprise", sub: "The day arrives" },
  { word: "Forever", sub: "She said yes" },
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [show, setShow] = useState(true);
  const [activeWord, setActiveWord] = useState(-1);
  const [burstIntensity, setBurstIntensity] = useState(0);

  const finish = useCallback(() => { setShow(false); onComplete(); }, [onComplete]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setActiveWord(0), 1000),
      setTimeout(() => setActiveWord(1), 2800),
      setTimeout(() => setActiveWord(2), 4600),
      setTimeout(() => setActiveWord(3), 6400),
      setTimeout(() => { setActiveWord(4); setBurstIntensity(1); }, 8200),
      setTimeout(() => setPhase(2), 9500),
      setTimeout(() => setPhase(3), 10200),
      setTimeout(finish, 11000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Background layers */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse at 50% 40%, #152336 0%, #0D1B2A 40%, #050D16 100%)",
          }} />

          {/* Subtle vignette */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.6) 100%)",
          }} />

          {/* Background photo reveal on "Forever" */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: activeWord >= 4 ? 0.2 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Image
              src="/images/proposals/beach-hero.jpg"
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-navy-700/70" />
          </motion.div>

          {/* Animated light rays */}
          <motion.div
            className="absolute inset-0 z-[1]"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 1 ? 0.08 : 0 }}
            transition={{ duration: 2 }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 origin-top-left"
                style={{
                  width: "200vmax",
                  height: "1px",
                  background: `linear-gradient(90deg, transparent, rgba(212,168,83,${0.15 + i * 0.03}), transparent)`,
                  transform: `rotate(${i * 60}deg)`,
                  transformOrigin: "0 0",
                }}
                animate={{
                  rotate: [i * 60, i * 60 + 360],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  rotate: { duration: 30 + i * 5, repeat: Infinity, ease: "linear" },
                  opacity: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
                }}
              />
            ))}
          </motion.div>

          <CinematicCanvas phase={phase} intensity={burstIntensity} />

          {/* Main content */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, filter: "blur(30px)" }}
              animate={{
                opacity: phase >= 1 ? 1 : 0,
                scale: phase >= 1 ? 1 : 0.3,
                filter: phase >= 1 ? "blur(0px)" : "blur(30px)",
              }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 md:mb-14 relative text-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.03, 0.12, 0.03],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-20 md:-inset-28 bg-primary/10 rounded-full blur-3xl"
              />
              <div className="relative z-10">
                <span
                  className="font-playfair text-5xl md:text-7xl italic font-light"
                  style={{
                    background: "linear-gradient(135deg, #D4A853 0%, #F5ECDA 40%, #D4A853 70%, #B8923F 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  fp
                </span>
                <div className="mt-2 flex flex-col items-center gap-0.5">
                  <span className="text-white/80 text-[10px] md:text-xs tracking-[0.4em] uppercase font-light">
                    Flawless Proposal
                  </span>
                  <span className="text-primary/50 text-[8px] md:text-[10px] tracking-[0.5em] uppercase font-light">
                    Bali
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Large cinematic journey words */}
            <div className="relative h-28 md:h-40 w-full flex items-center justify-center mb-4 z-20">
              <div
                className="absolute inset-0 -inset-x-8 rounded-full"
                style={{
                  background: "radial-gradient(ellipse at 50% 50%, rgba(5,13,22,0.85) 0%, rgba(5,13,22,0.4) 50%, transparent 70%)",
                }}
              />
              <AnimatePresence mode="wait">
                {activeWord >= 0 && activeWord < journey.length && (
                  <motion.div
                    key={activeWord}
                    initial={{ opacity: 0, scale: 0.7, y: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.1, y: -20, filter: "blur(6px)" }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute text-center z-10"
                  >
                    <h1
                      className={`font-playfair text-6xl md:text-8xl lg:text-9xl font-light tracking-wide ${
                        activeWord === 4 ? "italic" : activeWord === 2 ? "italic" : ""
                      }`}
                      style={{
                        color: activeWord === 4 ? "#D4A853" : "rgba(255,255,255,0.95)",
                        textShadow: activeWord === 4
                          ? "0 0 60px rgba(212,168,83,0.5), 0 0 120px rgba(212,168,83,0.2)"
                          : "0 2px 20px rgba(0,0,0,0.8)",
                      }}
                    >
                      {journey[activeWord].word}
                    </h1>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 0.5, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.5 }}
                      className="text-white/50 font-cormorant text-sm md:text-lg italic mt-2 md:mt-4 tracking-[0.15em]"
                    >
                      {journey[activeWord].sub}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Journey progress dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-2 md:gap-3 mt-4"
            >
              {journey.map((_, i) => (
                <div key={i} className="flex items-center gap-2 md:gap-3">
                  <motion.div
                    animate={{
                      scale: activeWord === i ? 1.5 : 1,
                      backgroundColor: activeWord >= i ? "#D4A853" : "rgba(255,255,255,0.15)",
                      boxShadow: activeWord === i ? "0 0 12px rgba(212,168,83,0.6)" : "none",
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full"
                  />
                  {i < journey.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: activeWord > i ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="w-4 md:w-8 h-[1px] bg-primary/30 origin-left"
                    />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase >= 2 ? 0.6 : 0, y: phase >= 2 ? 0 : 20 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="font-cormorant text-white text-base md:text-xl italic mt-10 md:mt-14 tracking-[0.2em] text-center"
            >
              Bali&apos;s Premier Proposal Planners
            </motion.p>
          </div>

          {/* Circle wipe transition */}
          <motion.div
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{
              clipPath: phase >= 3 ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)",
            }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-20 bg-ivory"
          />

          {/* Skip */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.5 }}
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
