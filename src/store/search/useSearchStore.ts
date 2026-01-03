import { create } from "zustand";

export type SearchParams = {
  job: string;
  location: string;
};

type SearchStore = {
  searchParams: SearchParams;
  setSearchParams: (params: SearchParams) => void;
};

export const useSearchStore = create<SearchStore>()((set) => ({
  searchParams: { job: "", location: "" },
  setSearchParams: (params) => set({ searchParams: params }),
}));
