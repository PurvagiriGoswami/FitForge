"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, ShoppingBag, Layers, 
  BarChart2, User, Heart 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

const MobileNav = () => {
  const pathname = usePathname();
  const { items, toggleCart } = useCartStore();
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { name: "Home", href: "/", icon: <Home size={20} /> },
    { name: "Shop", href: "/products", icon: <ShoppingBag size={20} /> },
    { name: "Stacks", href: "/stacks", icon: <Layers size={20} /> },
    { name: "Stats", href: "/dashboard", icon: <BarChart2 size={20} /> },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
      <div className="glass-dark rounded-2xl border border-white/10 px-6 py-4 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              pathname === item.href ? "text-primary scale-110" : "text-white/40 hover:text-white"
            )}
          >
            {item.icon}
            <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
          </Link>
        ))}
        
        <button
          onClick={toggleCart}
          className="relative flex flex-col items-center gap-1 text-white/40 hover:text-white transition-all"
        >
          <div className="relative">
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary rounded-full text-[8px] flex items-center justify-center text-black font-black">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Cart</span>
        </button>
      </div>
    </div>
  );
};

export default MobileNav;
