"use client";

import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PresentationControls, ContactShadows, Environment } from "@react-three/drei";
import ProteinJar from "@/components/3d/ProteinJar";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  ShoppingCart, Heart, Activity, Info, 
  ChevronRight, ArrowLeft, Star, Zap, 
  FlaskConical, Target, ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import FitForgeImage from "@/components/ui/FitForgeImage";

const productDetails = {
  "1": { id: "1", name: "Iso-Zero Whey", type: "Protein", price: 74.99, protein: 25, rating: 4.9, color: "#ccff00", calories: 120, servings: 72, flavor: "Chocolate Silk" },
  "2": { id: "2", name: "Nitro-Pre", type: "Pre-Workout", price: 49.99, protein: 0, rating: 4.8, color: "#00f2ff", calories: 10, servings: 30, flavor: "Electric Blue" },
  "3": { id: "3", name: "Amino-Recovery", type: "Recovery", price: 39.99, protein: 5, rating: 4.7, color: "#ff00ff", calories: 20, servings: 30, flavor: "Neon Punch" },
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const product = productDetails[id as keyof typeof productDetails] || productDetails["1"];
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavor);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  const flavors = ["Chocolate Silk", "Vanilla Dream", "Strawberry Blast"];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-white/40 hover:text-primary transition-colors mb-8 group uppercase tracking-widest">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> BACK TO PRODUCTS
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          {/* Left Side: 3D Viewer */}
          <div className="relative h-[500px] md:h-[700px] glass rounded-[3rem] border border-white/5 overflow-hidden">
             <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
             <div className="absolute top-10 left-10 z-10 flex flex-col gap-4">
                <div className="glass-dark p-3 rounded-2xl border border-white/5 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-black">
                      <Star fill="currentColor" size={20} />
                   </div>
                   <div>
                      <div className="text-[10px] font-black tracking-widest text-white/40 uppercase">Rating</div>
                      <div className="text-sm font-black">{product.rating} / 5.0</div>
                   </div>
                </div>
                <div className="glass-dark p-3 rounded-2xl border border-white/5 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-black">
                      <Activity size={20} />
                   </div>
                   <div>
                      <div className="text-[10px] font-black tracking-widest text-white/40 uppercase">Protein</div>
                      <div className="text-sm font-black">{product.protein}G PER SERVING</div>
                   </div>
                </div>
             </div>

             <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-primary font-bold animate-pulse">LOADING 3D...</div>}>
                <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 45 }}>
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

             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass-dark px-6 py-2 rounded-full border border-white/10 text-[10px] font-black tracking-widest uppercase text-white/40 animate-pulse">
                DRAG TO ROTATE 360°
             </div>
          </div>

          {/* Right Side: Product Info */}
          <div className="flex flex-col justify-center">
             <div className="mb-8">
                <div className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-4">Elite Performance</div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6 uppercase">
                   {product.name.split(' ')[0]} <br />
                   <span className="text-primary">{product.name.split(' ').slice(1).join(' ')}</span>
                </h1>
                <div className="flex items-center gap-6">
                   <div className="text-4xl font-black text-white">${product.price}</div>
                   <div className="glass-dark px-4 py-2 rounded-xl border border-white/5 text-xs font-bold text-white/40 uppercase tracking-widest">
                      {product.servings} SERVINGS
                   </div>
                </div>
             </div>

             <div className="space-y-10 mb-12">
                <div>
                   <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">Select Flavor</h3>
                   <div className="flex flex-wrap gap-3">
                      {flavors.map((flavor) => (
                         <button
                            key={flavor}
                            onClick={() => setSelectedFlavor(flavor)}
                            className={cn(
                               "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                               selectedFlavor === flavor 
                                 ? "bg-primary text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]" 
                                 : "glass border border-white/5 hover:border-white/20"
                            )}
                         >
                            {flavor}
                         </button>
                      ))}
                   </div>
                </div>

                <div className="flex items-center gap-6">
                   <div className="flex items-center glass rounded-2xl border border-white/5 p-1">
                      <button 
                         onClick={() => setQuantity(Math.max(1, quantity - 1))}
                         className="w-12 h-12 flex items-center justify-center text-xl font-bold hover:text-primary"
                      >
                         -
                      </button>
                      <div className="w-12 text-center font-black">{quantity}</div>
                      <button 
                         onClick={() => setQuantity(quantity + 1)}
                         className="w-12 h-12 flex items-center justify-center text-xl font-bold hover:text-primary"
                      >
                         +
                      </button>
                   </div>
                   <button 
                      onClick={() => addItem({ id: product.id, name: product.name, price: product.price, quantity })}
                      className="flex-1 btn-primary py-5 flex items-center justify-center gap-3 group uppercase text-xs"
                   >
                      <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
                      ADD TO CART
                   </button>
                   <button className="p-5 glass rounded-2xl border border-white/5 hover:text-accent transition-all">
                      <Heart size={24} />
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-3 gap-4">
                {[
                   { label: "Energy", value: `${product.calories} kcal`, icon: <Zap size={16} />, color: "text-primary" },
                   { label: "Purity", value: "Lab Tested", icon: <FlaskConical size={16} />, color: "text-secondary" },
                   { label: "Goal", value: "Muscle", icon: <Target size={16} />, color: "text-accent" },
                ].map((item, idx) => (
                   <div key={idx} className="glass p-4 rounded-2xl border border-white/5">
                      <div className={cn("mb-2", item.color)}>{item.icon}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">{item.label}</div>
                      <div className="text-sm font-black uppercase">{item.value}</div>
                   </div>
                ))}
             </div>
          </div>
        </div>

        {/* Scroll Storytelling: Ingredients Breakdown */}
        <section className="py-32">
           <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">WHAT'S <span className="text-primary">INSIDE?</span></h2>
              <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Transparency in every gram</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                 { title: "WHEY ISOLATE", desc: "90%+ protein content with zero lactose and fat. Absorbs in 30 minutes for rapid recovery.", icon: <ShieldCheck className="text-primary" size={40} /> },
                 { title: "BCAA COMPLEX", desc: "Leucine, Isoleucine, and Valine in 2:1:1 ratio to trigger muscle protein synthesis.", icon: <Activity className="text-secondary" size={40} /> },
                 { title: "DIGESTIVE ENZYMES", desc: "Patented DigeZyme blend for maximum absorption and zero bloating.", icon: <Zap className="text-accent" size={40} /> },
                 { title: "ZERO ADDED SUGAR", desc: "Stevia-sweetened for incredible taste without the glycemic spike.", icon: <FlaskConical className="text-white" size={40} /> },
              ].map((feature, idx) => (
                 <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="glass p-10 rounded-[3rem] border border-white/5 flex gap-8 items-start hover:border-primary/20 transition-all group"
                 >
                    <div className="p-5 glass-dark rounded-[2rem] border border-white/5 group-hover:bg-primary/5 transition-all">
                       {feature.icon}
                    </div>
                    <div>
                       <h3 className="text-2xl font-black mb-3 tracking-tight uppercase">{feature.title}</h3>
                       <p className="text-white/40 leading-relaxed font-medium">{feature.desc}</p>
                    </div>
                 </motion.div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
