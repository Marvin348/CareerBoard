import { create } from "zustand";

type PublishedFilter = "24h" | "7d" | "30d";

export type Filter = {
  published?: PublishedFilter;
  remote?: boolean;
  work_type?: string;
  career_level?: string;
};

type FilterStore = {
  filter: Filter;
  setFilters: (prop: Filter) => void;
  removeFilter: (key: keyof Filter) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterStore>()((set) => ({
  filter: {},
  setFilters: (prop) =>
    set((state) => ({
      filter: { ...state.filter, ...prop },
    })),

  removeFilter: (key) =>
    set((state) => {
      const next = { ...state.filter };
      delete next[key];
      return { filter: next };
    }),

  clearFilters: () => set({ filter: {} }),
}));
