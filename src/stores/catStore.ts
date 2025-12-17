import { create } from "zustand";

import { getRandomCat, getCatById, getCatList } from "../api/api";
import type { Cat } from "../types/cat.type";

interface CatStore {
  cat: Cat | null;
  catId: string;

  setCatId: (id: string) => void;
  fetchCatList: () => Promise<Cat[] | null>;
  fetchCatPage: () => Promise<void>;
  fetchRandomCat: () => Promise<void>;
}

export const useCatStore = create<CatStore>((set, get) => ({
  cat: null,
  catId: "",

  setCatId: (id) => set({ catId: id }),

  fetchCatList: async () => {
    try {
      const response = await getCatList();
      if (response) {
        return response;
      }
      return null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  fetchCatPage: async () => {
    const { catId } = get();
    if (!catId) return;

    try {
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
