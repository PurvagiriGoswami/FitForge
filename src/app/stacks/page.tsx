"use client";

import React, { useState } from "react";
import { useStackStore, StackProduct } from "@/store/useStackStore";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Plus, Trash2, Info, AlertCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragOverlay, DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableItem = ({ product, onRemove }: { product: StackProduct, onRemove: (id: string) => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: product.id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 0,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="glass p-5 rounded-2xl border border-white/5 flex items-center justify-between mb-3 group hover:border-primary/30 transition-all"
    >
      <div className="flex items-center gap-4" {...attributes} {...listeners}>
        <div className="w-12 h-12 glass-dark rounded-xl flex items-center justify-center text-primary font-black text-xl">
          {product.name[0]}
        </div>
        <div>
          <div className="font-bold">{product.name}</div>
          <div className="text-xs text-white/40 uppercase tracking-widest">{product.type}</div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <div className="text-sm font-bold text-primary">{product.protein}g Protein</div>
          <div className="text-xs text-white/40">${product.price}</div>
        </div>
        <button 
          onClick={() => onRemove(product.id)}
          className="p-2 hover:bg-red-500/20 text-red-500/60 hover:text-red-500 rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default function StackBuilderPage() {
  const { availableProducts, currentStack, addToStack, removeFromStack } = useStackStore();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const totalProtein = currentStack.reduce((acc, p) => acc + p.protein, 0);
  const totalPrice = currentStack.reduce((acc, p) => acc + p.price, 0);
  
  const suggestions = [
    { text: "Add Creatine for 20% better strength gains", show: !currentStack.some(p => p.id === "p4") },
    { text: "Protein target is low for muscle gain", show: totalProtein < 50 && currentStack.length > 0 },
    { text: "Consider Casein for night-time recovery", show: !currentStack.some(p => p.id === "p5") && currentStack.length > 1 },
  ].filter(s => s.show);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-2">Signature Feature</div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">BUILD YOUR <span className="text-primary">STACK</span></h1>
          </div>
          <p className="text-white/40 max-w-md text-lg leading-relaxed">
            Drag and drop products to build your perfect supplement regimen. 
            Real-time nutrition and cost analysis included.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Available Products */}
          <div className="lg:col-span-4">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              AVAILABLE <span className="text-primary">PRODUCTS</span>
            </h2>
            <div className="grid gap-4">
              {availableProducts.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ x: 5 }}
                  className={cn(
                    "glass p-4 rounded-2xl border border-white/5 flex items-center justify-between group transition-all",
                    currentStack.some(p => p.id === product.id) ? "opacity-40 grayscale" : "hover:border-primary/30"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 glass-dark rounded-lg flex items-center justify-center text-primary/60 font-black">
                      {product.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{product.name}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">{product.type}</div>
                    </div>
                  </div>
                  <button
                    disabled={currentStack.some(p => p.id === product.id)}
                    onClick={() => addToStack(product)}
                    className="p-2 bg-primary/10 hover:bg-primary text-primary hover:text-black rounded-xl transition-all disabled:hidden"
                  >
                    <Plus size={18} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Your Custom Stack */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">YOUR <span className="text-primary">STACK</span></h2>
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{currentStack.length} ITEMS</div>
            </div>

            <div className="min-h-[400px] glass rounded-[2.5rem] p-6 border border-primary/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
              
              <AnimatePresence mode="popLayout">
                {currentStack.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center p-12"
                  >
                    <div className="w-20 h-20 glass-dark rounded-full flex items-center justify-center mb-6 text-white/20">
                      <ShoppingBag size={32} />
                    </div>
                    <div className="text-xl font-bold text-white/40 mb-2">Stack is empty</div>
                    <p className="text-sm text-white/20">Add products from the left to start building your custom performance regimen.</p>
                  </motion.div>
                ) : (
                  <DndContext 
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={(event) => {
                      const { active, over } = event;
                      if (over && active.id !== over.id) {
                        // In a real app, we'd reorder the stack in the store
                      }
                      setActiveId(null);
                    }}
                    onDragStart={(event) => setActiveId(event.active.id as string)}
                  >
                    <SortableContext items={currentStack.map(p => p.id)} strategy={verticalListSortingStrategy}>
                      {currentStack.map((product) => (
                        <SortableItem key={product.id} product={product} onRemove={removeFromStack} />
                      ))}
                    </SortableContext>
                  </DndContext>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Analysis & Summary */}
          <div className="lg:col-span-3 space-y-6">
            <div className="glass p-8 rounded-[2rem] border border-white/10">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-tighter">
                STACK <span className="text-primary">ANALYSIS</span>
              </h3>
              
              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between text-xs font-bold text-white/40 uppercase mb-2">
                    <span>Total Protein</span>
                    <span>{totalProtein}g / 180g</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((totalProtein / 180) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="text-xs font-bold text-white/40 uppercase">Total Monthly Cost</div>
                  <div className="text-3xl font-black text-primary">${totalPrice.toFixed(2)}</div>
                </div>
              </div>

              <button className="w-full py-4 bg-primary text-black font-black rounded-xl hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] transition-all flex items-center justify-center gap-2 group">
                CHECKOUT STACK <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* AI Suggestions */}
            <div className="glass p-6 rounded-2xl border border-secondary/20">
              <h4 className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <AlertCircle size={14} /> AI COACH INSIGHTS
              </h4>
              <div className="space-y-3">
                {suggestions.length > 0 ? suggestions.map((s, idx) => (
                  <div key={idx} className="text-xs font-medium text-white/60 flex gap-3 p-3 glass-dark rounded-lg border border-white/5">
                    <Info size={14} className="text-secondary shrink-0" />
                    {s.text}
                  </div>
                )) : (
                  <div className="text-xs text-white/30 italic">Stack looks optimal for your goals!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
