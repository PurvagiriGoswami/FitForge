"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, PresentationControls } from "@react-three/drei";
import ProteinJar from "@/components/3d/ProteinJar";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden pt-20">
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden">
        <h1 className="text-[20vw] font-black text-white/5 whitespace-nowrap leading-none tracking-tighter">
          MUSCLE BLAST
        </h1>
      </div>

      {/* Content Side */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col items-start gap-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            NEXT-GEN NUTRITION
          </div>
          <h2 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
            UNLEASH <br />
            <span className="text-primary neon-text-primary">YOUR POWER</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed">
            The world's first AI-powered fitness ecosystem. Personalized supplements, 
            smart coaching, and real-time tracking integrated into one premium experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-wrap gap-6"
        >
          <button className="btn-primary group flex items-center gap-2">
            START TRANSFORMATION
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-4 text-sm font-bold tracking-widest hover:text-primary transition-colors">
            <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/10 hover:border-primary transition-all">
              <Play fill="currentColor" size={16} />
            </div>
            WATCH FILM
          </button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex gap-12 mt-8 md:mt-12"
        >
          <div>
            <div className="text-3xl font-black text-primary">500K+</div>
            <div className="text-xs text-white/40 font-bold tracking-widest uppercase">Users Globally</div>
          </div>
          <div>
            <div className="text-3xl font-black text-secondary">98%</div>
            <div className="text-xs text-white/40 font-bold tracking-widest uppercase">Goal Success</div>
          </div>
          <div>
            <div className="text-3xl font-black text-accent">AI</div>
            <div className="text-xs text-white/40 font-bold tracking-widest uppercase">Coaching</div>
          </div>
        </motion.div>
      </div>

      {/* 3D Model Side */}
      <div className="w-full h-[50vh] md:h-full md:w-1/2 cursor-grab active:cursor-grabbing">
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-primary font-bold animate-pulse">LOADING 3D...</div>}>
          <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 40 }}>
            <PresentationControls
              global
              config={{ mass: 2, tension: 500 }}
              snap={{ mass: 4, tension: 1500 }}
              rotation={[0, 0, 0]}
              polar={[-Math.PI / 3, Math.PI / 3]}
              azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
            >
              <ProteinJar />
            </PresentationControls>
            <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
          </Canvas>
        </Suspense>
      </div>
    </section>
  );
};

export default Hero;
