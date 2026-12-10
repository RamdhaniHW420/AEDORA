"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Layers from "@/components/landing/Layers";
import HowItWorks from "@/components/landing/HowItWorks";
import VisiMisi from "@/components/landing/VisiMisi";
import Team from "@/components/landing/Team";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <main>
      <motion.div
        aria-hidden
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-gradient-to-r from-brand via-brand-sky to-brand-leaf"
      />
      <Navbar />
      <Hero />
      <About />
      <Layers />
      <HowItWorks />
      <VisiMisi />
      <Team />
      <Footer />
    </main>
  );
}
