"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useComparisonStore } from "@/store/useComparisonStore";
import { X, Check, Activity, DollarSign, Star, Zap, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

const ComparisonEngine = () => {
  const { products, isOpen, toggleComparison, removeProduct } = useComparisonStore();

  if (!isOpen) return null;

  const specs = [
    { label: "Price", key: "price", prefix: "$" },
    { label: "Protein", key: "protein", suffix: "g" },
    { label: "Servings", key: "servings", suffix: "" },
    { label: "Calories", key: "calories", suffix: " kcal" },
    { label: "Rating", key: "rating", suffix: "/5" },
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={toggleComparison}
        className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-6xl glass rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col"
      >
        <div className="p-10 border-b border-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black tracking-tighter uppercase">PRODUCT <span className="text-primary">COMPARISON</span></h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-xs mt-2">Side-by-side elite performance analysis</p>
          </div>
          <button onClick={toggleComparison} className="p-3 hover:bg-white/10 rounded-full transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-x-auto p-10">
          <div className="grid grid-cols-4 gap-8 min-w-[900px]">
            {/* Labels Column */}
            <div className="pt-40 space-y-12">
               {specs.map((spec) => (
                  <div key={spec.label} className="h-12 flex items-center">
                     <span className="text-sm font-black text-white/20 uppercase tracking-[0.2em]">{spec.label}</span>
                  </div>
               ))}
               <div className="h-12 flex items-center">
                  <span className="text-sm font-black text-white/20 uppercase tracking-[0.2em]">Suitability</span>
               </div>
            </div>

            {/* Product Columns */}
            {products.map((product) => (
              <div key={product.id} className="relative group">
                <button 
                   onClick={() => removeProduct(product.id)}
                   className="absolute -top-4 -right-4 p-2 bg-red-500/20 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all z-10"
                >
                   <X size={16} />
                </button>

                <div className="text-center mb-10">
                  <div className="w-32 h-40 glass-dark rounded-2xl mx-auto mb-6 border border-white/5 flex items-center justify-center text-4xl font-black text-primary/20">
                    {product.name[0]}
                  </div>
                  <h3 className="text-xl font-black tracking-tight">{product.name}</h3>
                  <div className="text-xs font-bold text-white/40 uppercase tracking-widest mt-1">{product.type}</div>
                </div>

                <div className="space-y-12">
                   {specs.map((spec) => (
                      <div key={spec.label} className="h-12 glass-dark rounded-xl border border-white/5 flex items-center justify-center">
                         <span className="text-lg font-black text-white">
                            {spec.prefix}{product[spec.key as keyof typeof product]}{spec.suffix}
                         </span>
                      </div>
                   ))}
                   <div className="h-12 flex flex-col items-center justify-center gap-1">
                      <div className="flex items-center gap-1 text-primary">
                         <Check size={14} strokeWidth={3} />
                         <span className="text-[10px] font-black uppercase tracking-widest">ADVANCED ATHLETE</span>
                      </div>
                      <div className="flex items-center gap-1 text-secondary">
                         <Check size={14} strokeWidth={3} />
                         <span className="text-[10px] font-black uppercase tracking-widest">BULKING CYCLE</span>
                      </div>
                   </div>
                </div>

                <button className="w-full mt-10 py-4 btn-primary text-sm font-black">
                   ADD TO CART
                </button>
              </div>
            ))}

            {/* Add More Slot */}
            {products.length < 3 && (
               <div className="flex flex-col items-center justify-center glass border border-dashed border-white/10 rounded-[2rem] p-10 opacity-40 hover:opacity-100 transition-all">
                  <div className="w-16 h-16 rounded-full glass-dark flex items-center justify-center mb-4">
                     <Zap size={24} />
                  </div>
                  <div className="text-center">
                     <div className="font-bold text-sm mb-1 uppercase">Add to Compare</div>
                     <p className="text-[10px] text-white/40">Select another product to see how it stacks up.</p>
                  </div>
               </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ComparisonEngine;
