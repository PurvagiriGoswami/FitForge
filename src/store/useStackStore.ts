import { create } from "zustand";

export interface StackProduct {
  id: string;
  name: string;
  type: string;
  protein: number;
  price: number;
  image?: string;
}

interface StackState {
  availableProducts: StackProduct[];
  currentStack: StackProduct[];
  addToStack: (product: StackProduct) => void;
  removeFromStack: (productId: string) => void;
  clearStack: () => void;
}

const MOCK_PRODUCTS: StackProduct[] = [
  { id: "p1", name: "Iso-Zero Whey", type: "Protein", protein: 25, price: 74.99 },
  { id: "p2", name: "Nitro-Pre", type: "Pre-Workout", protein: 0, price: 49.99 },
  { id: "p3", name: "Amino-Recovery", type: "BCAA", protein: 5, price: 39.99 },
  { id: "p4", name: "Creatine Pure", type: "Strength", protein: 0, price: 29.99 },
  { id: "p5", name: "Casein Night", type: "Protein", protein: 24, price: 69.99 },
  { id: "p6", name: "Multi-Vitamin", type: "Health", protein: 0, price: 19.99 },
];

export const useStackStore = create<StackState>((set) => ({
  availableProducts: MOCK_PRODUCTS,
  currentStack: [],
  addToStack: (product) => set((state) => {
    if (state.currentStack.find(p => p.id === product.id)) return state;
    return { currentStack: [...state.currentStack, product] };
  }),
  removeFromStack: (productId) => set((state) => ({
    currentStack: state.currentStack.filter((p) => p.id !== productId),
  })),
  clearStack: () => set({ currentStack: [] }),
}));
