"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { 
  X, Trash2, ShoppingBag, 
  ArrowRight, ShieldCheck, 
  Truck, ArrowLeft 
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = totalPrice > 100 ? 0 : 15;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-2">Shopping Cart</div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">YOUR <span className="text-primary">ORDER</span></h1>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-white/40 hover:text-white transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> BACK TO SHOP
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 glass rounded-[3rem] border border-white/5 opacity-40">
            <div className="w-24 h-24 glass-dark rounded-full flex items-center justify-center mb-8 text-white/20">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-2xl font-black tracking-tight mb-2 uppercase">Your cart is empty</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-white/20">Fuel your fire by adding elite supplements</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="group relative glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col sm:flex-row items-center gap-8 transition-all hover:border-white/20"
                  >
                    <div className="w-32 h-32 glass-dark rounded-3xl flex items-center justify-center text-primary font-black text-4xl border border-white/5 shadow-2xl">
                      {item.name[0]}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-black tracking-tight">{item.name}</h3>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="p-3 glass rounded-xl border border-white/5 text-red-500 hover:bg-red-500/20 transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-6">UNIT PRICE: ${item.price}</div>
                      
                      <div className="flex items-center justify-center sm:justify-start gap-8">
                        <div className="flex items-center glass-dark rounded-xl border border-white/10 p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:text-primary"
                          >
                            -
                          </button>
                          <div className="w-10 text-center font-black">{item.quantity}</div>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:text-primary"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-2xl font-black text-primary tracking-tighter">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="glass p-10 rounded-[3rem] border border-white/5 sticky top-32">
                <h3 className="text-2xl font-black mb-10 tracking-tight uppercase">ORDER <span className="text-primary">SUMMARY</span></h3>
                
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-end">
                    <div className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Subtotal</div>
                    <div className="text-lg font-bold">${totalPrice.toFixed(2)}</div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Shipping</div>
                    <div className="text-lg font-bold text-secondary">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Tax (8%)</div>
                    <div className="text-lg font-bold">${tax.toFixed(2)}</div>
                  </div>
                  <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                    <div className="text-xs font-black uppercase tracking-[0.3em]">Total Amount</div>
                    <div className="text-4xl font-black text-primary tracking-tighter">${finalTotal.toFixed(2)}</div>
                  </div>
                </div>

                <button className="w-full py-6 btn-primary flex items-center justify-center gap-3 group text-sm">
                  PROCEED TO CHECKOUT <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-[10px] font-black text-white/40 uppercase tracking-widest">
                    <ShieldCheck size={14} className="text-primary" /> SECURE ENCRYPTED CHECKOUT
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-black text-white/40 uppercase tracking-widest">
                    <Truck size={14} className="text-secondary" /> ELITE EXPRESS SHIPPING
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
