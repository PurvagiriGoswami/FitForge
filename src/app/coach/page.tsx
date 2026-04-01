"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Bot, MessageSquare, Send, Activity, 
  Target, Zap, Flame, Calendar,
  ChevronRight, BrainCircuit
} from "lucide-react";

export default function CoachPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm your FitForge AI Coach. Based on your goals, I've prepared a custom plan. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "That's a great question! For your muscle-gain goal, I recommend increasing your protein intake by 20g on training days. Would you like me to adjust your stack?" 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-2">AI Powered</div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter">PERSONAL <span className="text-primary">COACH</span></h1>
          </div>
          <p className="text-white/40 max-w-md text-lg leading-relaxed">
            Your dedicated fitness expert, available 24/7 to optimize your training, 
            nutrition, and supplement stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Chat Interface */}
          <div className="lg:col-span-8 flex flex-col h-[600px] glass rounded-[3rem] border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-black">
                  <Bot size={24} />
                </div>
                <div>
                  <div className="font-black tracking-tight">FITFORGE AI</div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    Online & Ready
                  </div>
                </div>
              </div>
              <button className="glass-dark p-2 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
                <BrainCircuit size={20} className="text-primary" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              <AnimatePresence initial={false}>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "flex max-w-[80%] flex-col gap-2",
                      msg.role === "assistant" ? "self-start" : "self-end items-end"
                    )}
                  >
                    <div className={cn(
                      "p-5 rounded-3xl text-sm font-medium leading-relaxed",
                      msg.role === "assistant" 
                        ? "glass border border-white/5 rounded-tl-none" 
                        : "bg-primary text-black rounded-tr-none font-bold"
                    )}>
                      {msg.content}
                    </div>
                    <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest px-2">
                      {msg.role === "assistant" ? "FitForge Coach" : "You"} • Just now
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="p-6 border-t border-white/5 bg-white/5">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask your coach anything..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  className="w-full pl-6 pr-16 py-4 glass rounded-2xl border border-white/10 focus:border-primary/50 outline-none transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-2 bottom-2 aspect-square bg-primary text-black rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass p-8 rounded-[2.5rem] border border-white/5">
              <h3 className="text-lg font-black mb-6 uppercase tracking-tight">YOUR <span className="text-primary">SNAPSHOT</span></h3>
              <div className="space-y-6">
                {[
                  { label: "Active Goal", value: "Muscle Gain", icon: <Target className="text-primary" size={18} /> },
                  { label: "Daily Calories", value: "2,850 kcal", icon: <Flame className="text-secondary" size={18} /> },
                  { label: "Next Workout", value: "Legs & Core", icon: <Activity className="text-accent" size={18} /> },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 glass-dark rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-0.5">{item.label}</div>
                      <div className="text-sm font-black">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border border-primary/20 bg-primary/5">
              <h3 className="text-lg font-black mb-4 uppercase tracking-tight">COACH <span className="text-primary">INSIGHT</span></h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6 font-medium">
                "Based on your last 3 workouts, your recovery rate is 15% faster. 
                Consider increasing the intensity of your compound lifts by 2.5kg next session."
              </p>
              <button className="w-full py-4 glass rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-black transition-all flex items-center justify-center gap-2">
                VIEW RECOVERY DATA <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
