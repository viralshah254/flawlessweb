"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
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

export default function Home() {
  return (
    <>
      <SplashScreen onComplete={() => {}} />
      <SmoothScroll>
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
      </SmoothScroll>
    </>
  );
}
