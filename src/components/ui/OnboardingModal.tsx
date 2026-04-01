"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePersonalizationStore } from "@/store/usePersonalizationStore";
import { X, ChevronRight, ChevronLeft, Target, Utensils, CreditCard, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";

const OnboardingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { step, data, setGoal, setDiet, setBudget, setLevel, nextStep, prevStep, reset } = usePersonalizationStore();

  const handleComplete = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ccff00", "#00f2ff", "#ff00ff"],
    });
    // Here you would normally save to DB
    onClose();
  };

  const steps = [
    {
      id: 1,
      title: "What is your primary fitness goal?",
      subtitle: "We'll tailor your supplements to match your ambition.",
      icon: <Target className="text-primary" size={32} />,
      options: [
        { label: "Fat Loss", value: "fat-loss", desc: "Burn calories & maintain muscle" },
        { label: "Muscle Gain", value: "muscle-gain", desc: "Build strength & size" },
        { label: "Endurance", value: "endurance", desc: "Boost stamina & performance" },
      ],
      field: "goal",
      setter: setGoal,
    },
    {
      id: 2,
      title: "Your dietary preference?",
      subtitle: "Crucial for protein source selection.",
      icon: <Utensils className="text-secondary" size={32} />,
      options: [
        { label: "Vegetarian", value: "veg", desc: "Plant-based or dairy proteins" },
        { label: "Non-Vegetarian", value: "non-veg", desc: "All protein sources included" },
      ],
      field: "diet",
      setter: setDiet,
    },
    {
      id: 3,
      title: "Monthly budget range?",
      subtitle: "We'll find the best value for your goals.",
      icon: <CreditCard className="text-accent" size={32} />,
      options: [
        { label: "Budget Friendly", value: "budget", desc: "Essentials that work" },
        { label: "Performance", value: "mid", desc: "Optimal quality & value" },
        { label: "Elite", value: "premium", desc: "Highest purity & formulations" },
      ],
      field: "budget",
      setter: setBudget,
    },
    {
      id: 4,
      title: "Your experience level?",
      subtitle: "Helps us suggest the right complexity.",
      icon: <Activity className="text-white" size={32} />,
      options: [
        { label: "Beginner", value: "beginner", desc: "Just starting my journey" },
        { label: "Intermediate", value: "intermediate", desc: "Consistent training 1-2 years" },
        { label: "Advanced", value: "advanced", desc: "Elite athlete / 3+ years" },
      ],
      field: "level",
      setter: setLevel,
    },
  ];

  const currentStep = steps[step - 1];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl glass rounded-[2.5rem] border border-white/10 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          >
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/5">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: `${(step / steps.length) * 100}%` }}
              />
            </div>

            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="p-8 md:p-12">
              <div className="flex flex-col items-center text-center mb-10">
                <div className="mb-6 p-4 rounded-2xl glass-dark border border-white/5">
                  {currentStep.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tighter">
                  {currentStep.title}
                </h2>
                <p className="text-white/40 font-medium">
                  {currentStep.subtitle}
                </p>
              </div>

              <div className="grid gap-4">
                {currentStep.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      currentStep.setter(option.value as any);
                    }}
                    className={cn(
                      "group relative flex items-center justify-between p-6 rounded-2xl border transition-all duration-300",
                      data[currentStep.field as keyof typeof data] === option.value
                        ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(204,255,0,0.1)]"
                        : "glass border-white/5 hover:border-white/20"
                    )}
                  >
                    <div className="text-left">
                      <div className={cn(
                        "text-lg font-bold mb-1 group-hover:text-white transition-colors",
                        data[currentStep.field as keyof typeof data] === option.value ? "text-primary" : "text-white/70"
                      )}>
                        {option.label}
                      </div>
                      <div className="text-xs text-white/40 font-medium">{option.desc}</div>
                    </div>
                    {data[currentStep.field as keyof typeof data] === option.value && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <ChevronRight size={14} className="text-black stroke-[3px]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between mt-12">
                <button
                  onClick={prevStep}
                  disabled={step === 1}
                  className={cn(
                    "flex items-center gap-2 text-sm font-bold tracking-widest uppercase transition-all",
                    step === 1 ? "opacity-0 pointer-events-none" : "hover:text-primary"
                  )}
                >
                  <ChevronLeft size={18} /> BACK
                </button>

                {step < steps.length ? (
                  <button
                    onClick={nextStep}
                    disabled={!data[currentStep.field as keyof typeof data]}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                  >
                    CONTINUE <ChevronRight size={18} />
                  </button>
                ) : (
                  <button
                    onClick={handleComplete}
                    disabled={!data[currentStep.field as keyof typeof data]}
                    className="btn-primary bg-primary text-black shadow-[0_0_30px_rgba(204,255,0,0.4)]"
                  >
                    GENERATE MY PLAN
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OnboardingModal;
