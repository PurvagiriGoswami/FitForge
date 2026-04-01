"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  User, Settings, CreditCard, 
  Package, LogOut, ChevronRight,
  Shield, Bell, MapPin, ExternalLink
} from "lucide-react";

export default function ProfilePage() {
  const user = {
    name: "Elite Athlete",
    email: "athlete@fitforge.com",
    since: "March 2026",
    level: "Advanced",
    avatar: "E"
  };

  const menuItems = [
    { label: "My Orders", icon: <Package size={20} />, desc: "Track & manage your orders" },
    { label: "Refill Subscriptions", icon: <Package size={20} />, desc: "Manage your monthly stacks", color: "text-primary" },
    { label: "Payment Methods", icon: <CreditCard size={20} />, desc: "Securely manage your cards" },
    { label: "Address Book", icon: <MapPin size={20} />, desc: "Manage shipping destinations" },
    { label: "Notification Settings", icon: <Bell size={20} />, desc: "Control alerts & updates" },
    { label: "Account Security", icon: <Shield size={20} />, desc: "Update password & privacy" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16 p-10 glass rounded-[3rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl bg-primary flex items-center justify-center text-black font-black text-5xl shadow-[0_0_30px_rgba(204,255,0,0.4)]">
              {user.avatar}
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 glass-dark rounded-xl border border-white/10 flex items-center justify-center text-primary">
              <Settings size={20} />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <h1 className="text-4xl font-black tracking-tighter uppercase">{user.name}</h1>
              <div className="px-4 py-1.5 glass-dark rounded-full border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest inline-block self-center md:self-auto">
                {user.level} Level
              </div>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-bold text-white/40 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <ExternalLink size={14} /> {user.email}
              </div>
              <div className="flex items-center gap-2">
                <Package size={14} /> Member since {user.since}
              </div>
            </div>
          </div>

          <button className="px-8 py-4 glass-dark rounded-2xl border border-red-500/20 text-red-500 font-black text-xs uppercase tracking-[0.2em] hover:bg-red-500/10 transition-all flex items-center gap-3">
            <LogOut size={18} /> LOGOUT
          </button>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02, x: 5 }}
              className="group glass p-8 rounded-[2.5rem] border border-white/5 flex items-center justify-between text-left transition-all hover:border-white/20"
            >
              <div className="flex items-center gap-6">
                <div className={cn(
                  "w-14 h-14 glass-dark rounded-2xl flex items-center justify-center transition-all group-hover:bg-white/5",
                  item.color || "text-white/60"
                )}>
                  {item.icon}
                </div>
                <div>
                  <div className="text-lg font-black tracking-tight mb-1">{item.label}</div>
                  <div className="text-xs text-white/40 font-bold uppercase tracking-widest">{item.desc}</div>
                </div>
              </div>
              <ChevronRight size={24} className="text-white/10 group-hover:text-primary transition-all" />
            </motion.button>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <p className="text-[10px] font-black text-white/10 uppercase tracking-[0.3em]">
            FitForge Elite Membership System v2.4.1
          </p>
        </div>
      </div>
    </div>
  );
}
