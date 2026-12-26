"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

interface Spark {
  x: number; y: number; vx: number; vy: number;
  size: number; opacity: number; color: string; life: number; maxLife: number;
}

function SplashCanvas({ phase }: { phase: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const raf = useRef(0);
  const time = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    const w = window.innerWidth;
    const h = window.innerHeight;

    const ambient: Spark[] = [];
    for (let i = 0; i < 80; i++) {
      ambient.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.3 - Math.random() * 0.5,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4,
        color: Math.random() > 0.3 ? "#D4A853" : "#E5C57A",
        life: 999, maxLife: 999,
      });
    }

    const draw = () => {
      time.current += 0.016;
      ctx.clearRect(0, 0, w, h);

      ambient.forEach(p => {
        p.x += p.vx + Math.sin(time.current * 0.5 + p.y * 0.01) * 0.15;
        p.y += p.vy;
        p.opacity = 0.1 + Math.sin(time.current * 2 + p.x * 0.01) * 0.15;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fill();
      });

      sparks.current = sparks.current.filter(p => {
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.02;
        p.vx *= 0.99;
        p.life--;
        const progress = p.life / p.maxLife;
        p.opacity = progress;
        const s = p.size * (0.5 + progress * 0.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * 0.8;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
        return p.life > 0;
      });

      ctx.globalAlpha = 1;
      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    if (phase < 3) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const colors = ["#D4A853", "#E5C57A", "#B8923F", "#F5ECDA", "#FFFFFF", "#FFD700"];
    for (let ring = 0; ring < 3; ring++) {
      setTimeout(() => {
        for (let i = 0; i < 60; i++) {
          const angle = (Math.PI * 2 * i) / 60 + ring * 0.3;
          const speed = 2 + Math.random() * 6 + ring * 2;
          sparks.current.push({
            x: cx, y: cy,
            vx: Math.cos(angle) * speed * (0.5 + Math.random()),
            vy: Math.sin(angle) * speed * (0.5 + Math.random()),
            size: 1.5 + Math.random() * 3,
            opacity: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 60 + Math.random() * 40,
            maxLife: 100,
          });
        }
      }, ring * 100);
    }
  }, [phase]);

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

  const finish = useCallback(() => { setShow(false); onComplete(); }, [onComplete]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setActiveWord(0), 700),
      setTimeout(() => setActiveWord(1), 1200),
      setTimeout(() => setActiveWord(2), 1700),
      setTimeout(() => setActiveWord(3), 2200),
      setTimeout(() => { setActiveWord(4); setPhase(3); }, 2700),
      setTimeout(() => setPhase(4), 3600),
      setTimeout(() => setPhase(5), 4200),
      setTimeout(finish, 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ background: "linear-gradient(160deg, #050D16 0%, #0D1B2A 40%, #152336 70%, #0A1628 100%)" }}
        >
          <SplashCanvas phase={phase} />

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
              animate={{
                opacity: phase >= 1 ? 1 : 0,
                scale: phase >= 1 ? 1 : 0.5,
                filter: phase >= 1 ? "blur(0px)" : "blur(20px)",
              }}
              transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
              className="mb-12 relative"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.05, 0.12, 0.05],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-16 bg-primary/10 rounded-full blur-3xl"
              />
              <Image
                src="/images/logo-hires.png"
                alt="Flawless Proposal Bali"
                width={240}
                height={160}
                className="w-32 md:w-44 relative z-10 brightness-0 invert"
                priority
              />
            </motion.div>

            <div className="flex flex-col items-center gap-1 mb-8 relative z-10">
              <div className="flex items-center gap-2 md:gap-6">
                {journey.map((item, i) => (
                  <div key={item.word} className="flex items-center gap-2 md:gap-6">
                    <motion.div
                      className="flex flex-col items-center"
                      initial={{ opacity: 0, y: 30, scale: 0.8 }}
                      animate={{
                        opacity: activeWord >= i ? 1 : 0,
                        y: activeWord >= i ? 0 : 30,
                        scale: activeWord === i ? 1.1 : activeWord > i ? 0.9 : 0.8,
                      }}
                      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
                    >
                      <span
                        className="font-cormorant text-[10px] md:text-sm font-light tracking-[0.3em] uppercase transition-colors duration-500"
                        style={{
                          color: activeWord === i ? "#D4A853" : activeWord > i ? "rgba(255,255,255,0.25)" : "transparent",
                        }}
                      >
                        {item.word}
                      </span>
                    </motion.div>
                    {i < journey.length - 1 && (
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{
                          scaleX: activeWord > i ? 1 : 0,
                          opacity: activeWord > i ? 0.3 : 0,
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-2 md:w-6 h-[1px] bg-gradient-to-r from-primary to-primary/0 origin-left"
                      />
                    )}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeWord >= 0 && activeWord < journey.length && (
                  <motion.p
                    key={activeWord}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-white/40 font-cormorant text-xs md:text-sm italic mt-4 tracking-wider"
                  >
                    {journey[activeWord].sub}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 4 ? 0.5 : 0 }}
              transition={{ duration: 0.8 }}
              className="font-cormorant text-white text-sm md:text-lg italic relative z-10 tracking-[0.2em]"
            >
              Bali&apos;s Premier Proposal Planners
            </motion.p>
          </div>

          <motion.div
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{
              clipPath: phase >= 5 ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)",
            }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-20 bg-ivory"
          />

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1.5 }}
            onClick={finish}
            className="absolute bottom-8 right-8 z-30 text-white/20 text-[10px] tracking-[0.3em] uppercase hover:text-white/50 transition-colors duration-500"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
