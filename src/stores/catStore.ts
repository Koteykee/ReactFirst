import { create } from "zustand";
import { getRandomCat, getCatById } from "../api/api";
import type { Cat } from "../types/cat.type";

interface CatStore {
  cat: Cat | null;
  catId: string;
  isLoading: boolean;

  setCatId: (id: string) => void;
  fetchCatPage: () => Promise<void>;
  fetchRandomCat: () => Promise<void>;
}

export const useCatStore = create<CatStore>((set, get) => ({
  cat: null,
  isLoading: false,
  catId: "",

  setCatId: (id) => set({ catId: id }),

  fetchCatPage: async () => {
    set({ isLoading: true });
    try {
      const { catId } = get();
      if (!catId) return;

      const response = await getCatById(catId);
      set({ cat: response.data, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
    }
  },

  fetchRandomCat: async () => {
    set({ isLoading: true });
    try {
      const response = await getRandomCat();
      set({ cat: response.data[0], isLoading: false });
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
    }
  },
}));
