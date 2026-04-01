"use client";

import React, { useState } from "react";
import Hero from "@/components/home/Hero";
import OnboardingModal from "@/components/ui/OnboardingModal";
import { cn } from "@/lib/utils";
import { ChevronRight, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";
import FitForgeImage from "@/components/ui/FitForgeImage";

export default function Home() {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const { addItem } = useCartStore();

  const featuredProducts = [
    { id: "1", name: "Iso-Zero Whey", type: "Protein", price: 74.99, color: "#ccff00" },
    { id: "2", name: "Nitro-Pre", type: "Pre-Workout", price: 49.99, color: "#00f2ff" },
    { id: "3", name: "Amino-Recovery", type: "BCAA", price: 39.99, color: "#ff00ff" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Smart Personalization CTA Section */}
      <section className="py-24 px-6 md:px-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto glass rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 border border-primary/20 shadow-[0_0_50px_rgba(204,255,0,0.1)]">
          <div className="flex-1">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase">
              MEET YOUR <br />
              <span className="text-primary">AI FITNESS COACH</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-lg font-medium">
              Stop guessing. Our personalization engine analyzes your goals, diet, 
              and lifestyle to build the perfect supplement stack just for you.
            </p>
            <button 
              className="btn-primary"
              onClick={() => setIsOnboardingOpen(true)}
            >
              GET MY PERSONALIZED PLAN
            </button>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {[
              { label: "GOAL", value: "FAT LOSS", color: "text-primary" },
              { label: "DIET", value: "VEG", color: "text-secondary" },
              { label: "BUDGET", value: "$100-200", color: "text-accent" },
              { label: "LEVEL", value: "ADVANCED", color: "text-white" },
            ].map((item, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all">
                <div className="text-[10px] font-bold tracking-[0.2em] text-white/40 mb-1">{item.label}</div>
                <div className={cn("text-xl font-black", item.color)}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Scroll Storytelling Preview */}
      <section className="py-24 px-6 md:px-20">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-5xl font-black tracking-tighter uppercase">ELITE FORMULATIONS</h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm mt-2">Engineered for maximum performance</p>
          </div>
          <Link href="/products" className="text-primary font-bold hover:underline flex items-center gap-2 uppercase tracking-widest text-xs">
            VIEW ALL PRODUCTS <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, idx) => (
            <div key={idx} className="group relative glass rounded-[2rem] p-8 border border-white/5 hover:border-primary/50 transition-all duration-500 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all" />
              <div className="text-xs font-bold text-white/40 tracking-widest uppercase mb-2">{product.type}</div>
              <h3 className="text-3xl font-black mb-4 tracking-tighter">{product.name}</h3>
              <div className="text-2xl font-black text-primary mb-8">${product.price}</div>
              
              <div className="relative h-64 mb-8 flex items-center justify-center">
                 <FitForgeImage 
                   name={product.name} 
                   type={product.type} 
                   color={product.color}
                   className="w-48 h-64"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent pointer-events-none" />
              </div>

              <button 
                onClick={() => addItem({ id: product.id, name: product.name, price: product.price, quantity: 1 })}
                className="w-full py-4 glass rounded-xl font-black tracking-widest hover:bg-primary hover:text-black transition-all flex items-center justify-center gap-2 uppercase text-xs"
              >
                <ShoppingCart size={18} /> ADD TO CART
              </button>
            </div>
          ))}
        </div>
      </section>

      <OnboardingModal 
        isOpen={isOnboardingOpen} 
        onClose={() => setIsOnboardingOpen(false)} 
      />
    </div>
  );
}
