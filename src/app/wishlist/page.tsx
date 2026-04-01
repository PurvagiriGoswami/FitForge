"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Heart, ShoppingCart, Trash2, 
  ArrowLeft, ShoppingBag, Eye, Star 
} from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

const MOCK_WISHLIST = [
  { id: "1", name: "Iso-Zero Whey", type: "Protein", price: 74.99, rating: 4.9, protein: 25 },
  { id: "2", name: "Nitro-Pre", type: "Pre-Workout", price: 49.99, rating: 4.8, protein: 0 },
];

export default function WishlistPage() {
  const { addItem } = useCartStore();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="text-accent font-black tracking-[0.3em] uppercase text-xs mb-2">My Collection</div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">ELITE <span className="text-accent">WISHLIST</span></h1>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-white/40 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> CONTINUE SHOPPING
          </Link>
        </div>

        {MOCK_WISHLIST.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 glass rounded-[3rem] border border-white/5 opacity-40">
            <div className="w-24 h-24 glass-dark rounded-full flex items-center justify-center mb-8 text-white/20">
              <Heart size={40} />
            </div>
            <h2 className="text-2xl font-black tracking-tight mb-2 uppercase">Your wishlist is empty</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-white/20">Fuel your fire by adding products you love</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {MOCK_WISHLIST.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group relative glass rounded-[2.5rem] p-8 border border-white/5 hover:border-accent/30 transition-all duration-500"
                >
                  <div className="absolute top-6 right-6 z-10">
                    <button className="p-3 glass-dark rounded-full text-accent hover:text-white transition-all">
                      <Heart size={18} fill="currentColor" />
                    </button>
                  </div>

                  <div className="relative h-64 mb-8 flex items-center justify-center cursor-pointer">
                    <Link href={`/products/${product.id}`} className="w-full h-full flex items-center justify-center">
                      <div className="w-32 h-48 glass-dark rounded-xl border border-white/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl flex items-center justify-center text-4xl font-black text-white/5 uppercase">
                        {product.name[0]}
                      </div>
                    </Link>
                  </div>

                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase mb-1">{product.type}</div>
                      <h3 className="text-2xl font-black tracking-tight">{product.name}</h3>
                    </div>
                    <div className="text-xl font-black text-accent">${product.price}</div>
                  </div>

                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center gap-1.5 px-3 py-1 glass-dark rounded-lg text-[10px] font-black uppercase tracking-widest text-accent/80">
                      <Star size={12} fill="currentColor" /> {product.rating}/5.0
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-white/20">
                      STOCK: IN STOCK
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => addItem({ id: product.id, name: product.name, price: product.price, quantity: 1 })}
                      className="flex-1 py-4 bg-accent text-white font-black rounded-xl hover:shadow-[0_0_20px_rgba(255,0,255,0.4)] transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} /> MOVE TO CART
                    </button>
                    <button className="p-4 glass rounded-xl border border-white/5 hover:bg-red-500/20 hover:text-red-500 transition-all">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
