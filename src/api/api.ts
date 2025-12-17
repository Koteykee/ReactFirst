import axios from "axios";

import { CAT_API, CAT_API_KEY } from "../config/config";
import type { Cat } from "../types/cat.type";

const Api = axios.create({ baseURL: `${CAT_API}` });

export const getCatById = (catId: string) => Api.get(`/${catId}`);

export const getCatList = async (num = 50): Promise<Cat[]> => {
  const { data } = await Api.get(
    `/search?page=0&limit=${num}&has_breeds=1&api_key=${CAT_API_KEY}`
  );
  return data;
};

export const getRandomCat = () =>
  Api.get(`/search?has_breeds=1&api_key=${CAT_API_KEY}`);
