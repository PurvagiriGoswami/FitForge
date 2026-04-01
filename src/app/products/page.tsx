"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Filter, Search, ShoppingCart, Heart, Eye, ChevronDown, Repeat } from "lucide-react";
import Link from "next/link";
import { useComparisonStore } from "@/store/useComparisonStore";
import ComparisonEngine from "@/components/ui/ComparisonEngine";
import { useCartStore } from "@/store/useCartStore";
import FitForgeImage from "@/components/ui/FitForgeImage";

const categories = ["All", "Protein", "Pre-Workout", "Recovery", "Health"];
const products = [
  { id: "1", name: "Iso-Zero Whey", type: "Protein", price: 74.99, protein: 25, rating: 4.9, color: "#ccff00", servings: 72, calories: 120 },
  { id: "2", name: "Nitro-Pre", type: "Pre-Workout", price: 49.99, protein: 0, rating: 4.8, color: "#00f2ff", servings: 30, calories: 10 },
  { id: "3", name: "Amino-Recovery", type: "Recovery", price: 39.99, protein: 5, rating: 4.7, color: "#ff00ff", servings: 30, calories: 20 },
  { id: "4", name: "Casein Night", type: "Protein", price: 69.99, protein: 24, rating: 4.8, color: "#ccff00", servings: 60, calories: 110 },
  { id: "5", name: "Creatine Pure", type: "Health", price: 29.99, protein: 0, rating: 4.9, color: "#00f2ff", servings: 100, calories: 0 },
  { id: "6", name: "Multi-Vitamin", type: "Health", price: 19.99, protein: 0, rating: 4.6, color: "#ffffff", servings: 60, calories: 0 },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { addProduct, toggleComparison, products: comparisonProducts } = useComparisonStore();
  const { addItem } = useCartStore();

  const filteredProducts = products.filter(p => 
    (selectedCategory === "All" || p.type === selectedCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">ELITE <span className="text-primary">SUPPLEMENTS</span></h1>
            <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-xs mt-2">Precision engineered performance</p>
          </div>
          <div className="flex w-full md:w-auto gap-4">
             <div className="relative flex-1 md:w-64">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
               <input 
                 type="text" 
                 placeholder="Search products..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full pl-12 pr-4 py-3 glass rounded-xl border border-white/5 focus:border-primary/50 outline-none transition-all text-sm"
               />
             </div>
             <button className="glass p-3 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
               <Filter size={20} />
             </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all",
                  selectedCategory === cat 
                    ? "bg-primary text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]" 
                    : "glass border border-white/5 hover:border-white/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          {comparisonProducts.length > 0 && (
            <button 
              onClick={toggleComparison}
              className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-black rounded-full text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all hover:scale-105 active:scale-95"
            >
              <Repeat size={16} /> COMPARE ({comparisonProducts.length})
            </button>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative glass rounded-[2.5rem] p-8 border border-white/5 hover:border-primary/30 transition-all duration-500"
              >
                <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
                  <button className="p-3 glass-dark rounded-full hover:text-accent transition-all">
                    <Heart size={18} />
                  </button>
                  <button 
                    onClick={() => addProduct(product)}
                    className={cn(
                      "p-3 glass-dark rounded-full transition-all",
                      comparisonProducts.find(p => p.id === product.id) ? "text-primary border-primary/50" : "hover:text-primary"
                    )}
                  >
                    <Repeat size={18} />
                  </button>
                </div>

                <div className="relative h-64 mb-8 flex items-center justify-center cursor-pointer">
                  <Link href={`/products/${product.id}`} className="w-full h-full flex items-center justify-center">
                    <FitForgeImage 
                      name={product.name} 
                      type={product.type} 
                      color={product.color}
                      className="w-48 h-64"
                    />
                  </Link>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-4 bg-black/40 blur-xl rounded-full group-hover:scale-150 transition-all duration-500" />
                </div>

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase mb-1">{product.type}</div>
                    <h3 className="text-2xl font-black tracking-tight">{product.name}</h3>
                  </div>
                  <div className="text-xl font-black text-primary">${product.price}</div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-1.5 px-3 py-1 glass-dark rounded-lg text-[10px] font-black uppercase tracking-widest text-primary/80">
                    <Activity size={12} /> {product.protein}g PROTEIN
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/20">
                    RATING: {product.rating}/5
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => addItem({ id: product.id, name: product.name, price: product.price, quantity: 1 })}
                    className="flex-1 btn-primary py-3 px-0 flex items-center justify-center gap-2 text-xs uppercase"
                  >
                    <ShoppingCart size={18} /> ADD TO CART
                  </button>
                  <Link 
                    href={`/products/${product.id}`}
                    className="p-3 glass rounded-xl border border-white/5 hover:border-white/20 transition-all"
                  >
                    <Eye size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      <ComparisonEngine />
    </div>
  );
}
