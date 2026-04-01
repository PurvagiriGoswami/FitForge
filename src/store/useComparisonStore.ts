import { create } from "zustand";

export interface ComparisonProduct {
  id: string;
  name: string;
  type: string;
  price: number;
  protein: number;
  servings: number;
  rating: number;
  calories: number;
}

interface ComparisonState {
  products: ComparisonProduct[];
  isOpen: boolean;
  toggleComparison: () => void;
  addProduct: (product: ComparisonProduct) => void;
  removeProduct: (id: string) => void;
  clearProducts: () => void;
}

export const useComparisonStore = create<ComparisonState>((set) => ({
  products: [],
  isOpen: false,
  toggleComparison: () => set((state) => ({ isOpen: !state.isOpen })),
  addProduct: (product) => set((state) => {
    if (state.products.length >= 3) return state; // Limit to 3 products
    if (state.products.find(p => p.id === product.id)) return state;
    return { products: [...state.products, product] };
  }),
  removeProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id),
  })),
  clearProducts: () => set({ products: [] }),
}));
