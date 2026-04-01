"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";
import { 
  TrendingUp, Activity, Flame, Dumbbell, 
  Calendar, ChevronRight, Award, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const weightData = [
  { day: "Mon", weight: 82.5 },
  { day: "Tue", weight: 82.2 },
  { day: "Wed", weight: 82.4 },
  { day: "Thu", weight: 81.9 },
  { day: "Fri", weight: 81.7 },
  { day: "Sat", weight: 81.5 },
  { day: "Sun", weight: 81.2 },
];

const intakeData = [
  { name: "Protein", current: 165, target: 180, color: "#ccff00" },
  { name: "Carbs", current: 240, target: 300, color: "#00f2ff" },
  { name: "Fats", current: 55, target: 70, color: "#ff00ff" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter">ELITE <span className="text-primary">DASHBOARD</span></h1>
            <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-xs mt-2">Welcome back, Athlete</p>
          </div>
          <div className="flex gap-4">
            <button className="glass px-6 py-3 rounded-xl text-sm font-bold border border-white/5 hover:border-primary/30 transition-all">
              EXPORT DATA
            </button>
            <button className="btn-primary py-3 px-6 text-sm">
              LOG WORKOUT
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Daily Calories", value: "2,450", unit: "kcal", icon: <Flame size={20} />, color: "text-primary", progress: 85 },
            { label: "Active Time", value: "85", unit: "min", icon: <Activity size={20} />, color: "text-secondary", progress: 70 },
            { label: "Protein Goal", value: "165", unit: "g", icon: <Dumbbell size={20} />, color: "text-accent", progress: 92 },
            { label: "Weight Trend", value: "-1.3", unit: "kg", icon: <TrendingUp size={20} />, color: "text-white", progress: 100 },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-all" />
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 glass-dark rounded-xl text-white/60">
                  {stat.icon}
                </div>
                <div className="text-[10px] font-black tracking-widest text-white/20 uppercase">Real-time</div>
              </div>
              <div className="flex items-end gap-1 mb-2">
                <span className={cn("text-3xl font-black tracking-tighter", stat.color)}>{stat.value}</span>
                <span className="text-xs font-bold text-white/40 mb-1.5 uppercase tracking-widest">{stat.unit}</span>
              </div>
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">{stat.label}</div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className={cn("h-full", stat.color.replace('text-', 'bg-'))}
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.progress}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-8 glass p-8 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-xl font-black tracking-tight">WEIGHT <span className="text-primary">PROGRESSION</span></h2>
                <p className="text-xs text-white/40 font-bold uppercase tracking-widest mt-1">Last 7 days analysis</p>
              </div>
              <div className="flex gap-2">
                {['Week', 'Month', 'Year'].map((t) => (
                  <button key={t} className={cn(
                    "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    t === 'Week' ? "bg-primary text-black" : "glass hover:bg-white/5"
                  )}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ccff00" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ccff00" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 'bold' }} 
                  />
                  <YAxis 
                    hide 
                    domain={['dataMin - 1', 'dataMax + 1']} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#ccff00', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#ccff00" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorWeight)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column: Nutrition & Goals */}
          <div className="lg:col-span-4 space-y-8">
            {/* Nutrition Breakdown */}
            <div className="glass p-8 rounded-[2.5rem] border border-white/5">
              <h2 className="text-xl font-black mb-8 tracking-tight uppercase">MACRO <span className="text-secondary">TARGETS</span></h2>
              <div className="space-y-8">
                {intakeData.map((macro, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-end mb-3">
                      <div className="font-bold text-sm tracking-widest uppercase">{macro.name}</div>
                      <div className="text-right">
                        <span className="text-lg font-black" style={{ color: macro.color }}>{macro.current}g</span>
                        <span className="text-xs text-white/20 font-bold"> / {macro.target}g</span>
                      </div>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full"
                        style={{ backgroundColor: macro.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(macro.current / macro.target) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="glass p-8 rounded-[2.5rem] border border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary rounded-xl text-black">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-black text-lg tracking-tight uppercase">NEXT MILESTONE</h3>
                  <p className="text-xs text-white/40 font-bold uppercase tracking-widest">30-Day Streak</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-primary" />
                <span className="text-xs font-black uppercase tracking-widest">28 / 30 DAYS</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[93%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Prediction */}
        <div className="mt-10 glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 glass-dark rounded-2xl flex items-center justify-center text-primary border border-white/5">
              <Calendar size={32} />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight uppercase">SUBSCRIPTION <span className="text-primary">INTELLIGENCE</span></h3>
              <p className="text-white/40 text-sm max-w-md">Our AI predicts your Iso-Zero Whey will run out in <span className="text-white font-bold">4 days</span>. Would you like to refill now?</p>
            </div>
          </div>
          <button className="btn-primary whitespace-nowrap group flex items-center gap-2">
            REFILL NOW <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
