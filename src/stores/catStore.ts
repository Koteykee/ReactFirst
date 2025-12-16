import { create } from "zustand";
import { getRandomCat, getCatById } from "../api/api";
import type { Cat } from "../types/cat.type";

interface CatStore {
  cat: Cat | null;
  catId: string;

  setCatId: (id: string) => void;
  fetchCatPage: () => Promise<void>;
  fetchRandomCat: () => Promise<void>;
}

export const useCatStore = create<CatStore>((set, get) => ({
  cat: null,
  catId: "",

  setCatId: (id) => set({ catId: id }),

  fetchCatPage: async () => {
    try {
      const { catId } = get();
      if (!catId) return;

      const response = await getCatById(catId);
      set({ cat: response.data });
    } catch (error) {
      console.error(error);
    }
  },

  fetchRandomCat: async () => {
    try {
      const response = await getRandomCat();
      set({ cat: response.data[0] });
    } catch (error) {
      console.error(error);
    }
  },
}));
