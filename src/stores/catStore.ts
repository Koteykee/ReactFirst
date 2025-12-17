import { create } from "zustand";

import { getRandomCat, getCatById, getCatList } from "../api/api";
import type { Cat } from "../types/cat.type";

interface CatStore {
  cats: Cat[];
  cat: Cat | null;
  catId: string;
  isLoading: boolean;

  setCatId: (id: string) => void;
  fetchCatList: () => Promise<void>;
  fetchCatPage: () => Promise<void>;
  fetchRandomCat: () => Promise<void>;
}

export const useCatStore = create<CatStore>((set, get) => ({
  cats: [],
  cat: null,
  isLoading: false,
  catId: "",

  setCatId: (id) => set({ catId: id }),

  fetchCatList: async () => {
    set({ isLoading: true });
    try {
      const response = await getCatList();
      set({ cats: response.data, isLoading: false });
    } catch (error) {
      console.log(error);
      set({ isLoading: false });
    }
  },

  fetchCatPage: async () => {
    const { catId } = get();
    if (!catId) return;

    set({ isLoading: true });
    try {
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
