"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CartDrawer = () => {
  const { items, isOpen, toggleCart, removeItem, updateQuantity } = useCartStore();
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md glass-dark border-l border-white/10 z-[101] flex flex-col"
          >
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-primary" />
                <h2 className="text-xl font-black tracking-tighter uppercase">YOUR <span className="text-primary">CART</span></h2>
              </div>
              <button onClick={toggleCart} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-20 h-20 glass rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={32} />
                  </div>
                  <div className="text-lg font-bold">Cart is empty</div>
                  <p className="text-xs font-medium uppercase tracking-widest mt-2">Start adding fuel to your engine</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 glass rounded-2xl border border-white/5">
                    <div className="w-20 h-20 glass-dark rounded-xl flex items-center justify-center text-primary font-black text-2xl border border-white/5">
                      {item.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-sm truncate pr-2">{item.name}</h3>
                        <div className="text-primary font-black text-sm">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                      <div className="text-[10px] text-white/40 font-black uppercase tracking-widest mb-4">${item.price} PER UNIT</div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center glass-dark rounded-lg border border-white/5 p-0.5">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary"
                          >
                            -
                          </button>
                          <div className="w-8 text-center text-xs font-bold">{item.quantity}</div>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="p-2 hover:bg-red-500/10 text-red-500/60 hover:text-red-500 transition-all rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-white/5 glass-dark">
              <div className="flex justify-between items-end mb-6">
                <div className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Total Amount</div>
                <div className="text-3xl font-black text-primary tracking-tighter">${totalPrice.toFixed(2)}</div>
              </div>
              <button className="w-full py-5 btn-primary flex items-center justify-center gap-2 group">
                CHECKOUT SECURELY <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="mt-4 flex items-center justify-center gap-4 text-[10px] font-black text-white/20 uppercase tracking-widest">
                <span>Free Shipping</span>
                <span className="w-1 h-1 bg-white/20 rounded-full" />
                <span>30-Day Guarantee</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
