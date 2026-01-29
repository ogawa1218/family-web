"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FloatingWrapper } from "@/hooks/useFloatingAnimation";
import { Quote, Heart } from "lucide-react"; // Icons
import { Player } from "@remotion/player";
import { FamilyHero } from "@/remotion/compositions/FamilyHero";

import { Navigation } from "@/components/layout/Navigation";
import { AboutSection } from "@/components/layout/AboutSection";
import { BlogSection } from "@/components/layout/BlogSection";
import { PhotoSection } from "@/components/layout/PhotoSection";

import { MembersSection } from "@/components/layout/MembersSection";
import { CollectionsSection } from "@/components/layout/CollectionsSection";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#Fdfbf7] text-[#4a4a4a]">
      {/* --- Navigation --- */}
      <Navigation />

      {/* --- Hero Section --- */}
      <section className="relative h-screen w-full flex items-center justify-center">

        {/* Background: Remotion Player (Real-time Rendering) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Player
            component={FamilyHero}
            durationInFrames={300}
            fps={30}
            compositionWidth={1920}
            compositionHeight={1080}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.9,
            }}
            autoPlay
            loop
            controls={false}
          />
          {/* Overlay: Warm Filter */}
          <div className="absolute inset-0 bg-orange-50/20 mix-blend-overlay pointer-events-none" />
        </div>

        {/* --- SVG Mask / Organic Border Effect --- */}
        {/* This creates the "Rough Edge" around the content, making it look like a memory inside a frame */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <svg className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <mask id="rough-edge">
                <rect width="100%" height="100%" fill="white" />
                {/* This path mimics a rough hand-drawn border. In reality, we'd use a complex SVG path or texture image. */}
                <rect x="5%" y="5%" width="90%" height="90%" rx="20" fill="black" stroke="black" strokeWidth="20" strokeDasharray="10 5" />
              </mask>
            </defs>
            {/* White frame covering the edges */}
            <rect width="100%" height="100%" fill="#Fdfbf7" mask="url(#rough-edge)" opacity="0.1" />
            {/* Simplified: Just a gradient fade for now to look cleaner */}
            <rect width="100%" height="100%" fill="url(#hero-gradient)" />
            <linearGradient id="hero-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#Fdfbf7" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#Fdfbf7" stopOpacity="0" />
              <stop offset="100%" stopColor="#Fdfbf7" stopOpacity="0.8" />
            </linearGradient>
          </svg>
        </div>


        {/* --- Floating Content (Antigravity Vibe) --- */}
        <div className="z-20 flex flex-col items-center text-center">
          <FloatingWrapper delay={0.5}>
            <h1 className="mb-4 font-serif text-6xl font-black tracking-tight text-white drop-shadow-md md:text-8xl lg:text-9xl opacity-90" translate="no">
              Family<span className="text-orange-200">.</span>
            </h1>
          </FloatingWrapper>

          <FloatingWrapper delay={1.0}>
            <p className="mt-4 flex max-w-md items-center justify-center gap-2 rounded-full backdrop-blur-sm bg-white/30 px-6 py-3 text-lg font-medium text-white shadow-lg backdrop-blur-md" translate="no">
              <Quote className="h-4 w-4 rotate-180" />
              World's Warmest Home
              <Quote className="h-4 w-4" />
            </p>
          </FloatingWrapper>
        </div>

      </section>

      {/* --- About Section --- */}
      <AboutSection />

      {/* --- Blog Section --- */}
      <BlogSection />

      {/* --- Photo Section --- */}
      <PhotoSection />

      {/* --- Members Section --- */}
      <MembersSection />

      {/* --- Collections Section --- */}
      <CollectionsSection />

      {/* --- Footer (Simple) --- */}
      <footer className="w-full py-8 text-center text-xs text-gray-400">
        <p translate="no">© 2026 Family Vibe Project. Built with Love & Antigravity.</p>
      </footer>
    </main>
  );
}
