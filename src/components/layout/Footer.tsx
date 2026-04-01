"use client";

import React from "react";
import Link from "next/link";
import { 
  Instagram, Twitter, Youtube, 
  Mail, MapPin, Phone, ShieldCheck 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative z-10 pt-20 pb-32 md:pb-12 px-6 md:px-20 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-black font-black text-2xl">F</span>
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">
              FIT<span className="text-primary">FORGE</span>
            </span>
          </Link>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs">
            The world's most advanced fitness nutrition ecosystem. 
            Personalized by AI, powered by science, delivered to your door.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Youtube].map((Icon, idx) => (
              <Link key={idx} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:text-primary transition-all">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-white/20">Explore</h4>
          <ul className="space-y-4">
            {["All Products", "Build Your Stack", "AI Fitness Coach", "Scientific Research", "Elite Athletes"].map((link) => (
              <li key={link}>
                <Link href="#" className="text-sm font-bold text-white/60 hover:text-primary transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-8 text-white/20">Support</h4>
          <ul className="space-y-4">
            {["Track Order", "Refill Subscription", "Shipping Policy", "Refunds & Returns", "Contact Expert"].map((link) => (
              <li key={link}>
                <Link href="#" className="text-sm font-bold text-white/60 hover:text-primary transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="glass p-8 rounded-3xl border border-white/5">
          <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-4">JOIN THE ELITE</h4>
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-6">Get 15% off your first AI-generated stack</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email address"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-primary/50 transition-all"
            />
            <button className="absolute right-1 top-1 bottom-1 bg-primary text-black px-4 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
              JOIN
            </button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-primary/60">
            <ShieldCheck size={12} />
            <span>SECURE ENCRYPTED CHECKOUT</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">
        <div>© 2026 FITFORGE ECOSYSTEM. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
