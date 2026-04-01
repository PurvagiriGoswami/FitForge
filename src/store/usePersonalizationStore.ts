import { create } from "zustand";

interface PersonalizationData {
  goal: "fat-loss" | "muscle-gain" | "endurance" | null;
  diet: "veg" | "non-veg" | null;
  budget: "budget" | "mid" | "premium" | null;
  level: "beginner" | "intermediate" | "advanced" | null;
}

interface PersonalizationState {
  data: PersonalizationData;
  step: number;
  setGoal: (goal: PersonalizationData["goal"]) => void;
  setDiet: (diet: PersonalizationData["diet"]) => void;
  setBudget: (budget: PersonalizationData["budget"]) => void;
  setLevel: (level: PersonalizationData["level"]) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

export const usePersonalizationStore = create<PersonalizationState>((set) => ({
  data: {
    goal: null,
    diet: null,
    budget: null,
    level: null,
  },
  step: 1,
  setGoal: (goal) => set((state) => ({ data: { ...state.data, goal } })),
  setDiet: (diet) => set((state) => ({ data: { ...state.data, diet } })),
  setBudget: (budget) => set((state) => ({ data: { ...state.data, budget } })),
  setLevel: (level) => set((state) => ({ data: { ...state.data, level } })),
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: Math.max(1, state.step - 1) })),
  reset: () => set({ data: { goal: null, diet: null, budget: null, level: null }, step: 1 }),
}));
