"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import StoryJourney from "@/components/StoryJourney";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Weddings from "@/components/Weddings";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const SplashScreen = dynamic(() => import("@/components/SplashScreen"), { ssr: false });
const Confetti = dynamic(() => import("@/components/Confetti"), { ssr: false });
const FloatingElements = dynamic(() => import("@/components/FloatingElements"), { ssr: false });

export default function Home() {
  const [splashDone, setSplashDone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  }, []);

  return (
    <>
      <SplashScreen onComplete={handleSplashComplete} />
      <Confetti active={showConfetti} />

      <div
        className={`transition-opacity duration-700 ${
          splashDone ? "opacity-100" : "opacity-0"
        }`}
      >
        <FloatingElements />
        <Header />
        <main>
          <Hero />
          <Stats />
          <StoryJourney />
          <Services />
          <Projects />
          <Process />
          <About />
          <Testimonials />
          <Weddings />
          <FAQ />
          <CTA />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}
