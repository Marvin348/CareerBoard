import { create } from "zustand";
import { persist } from "zustand/middleware";

type SearchHistoryStore = {
  searchHistory: string[];
  setSearchHistory: (title: string) => void;
};

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  persist(
    (set) => ({
      searchHistory: [],
      setSearchHistory: (title) =>
        set((state) => {
          const exists = state.searchHistory.includes(title);

          if (exists) {
            return state;
          }

          return { searchHistory: [...state.searchHistory, title] };
        }),
    }),
    {
      name: "SearchHistory",
      partialize: (state) => ({ searchHistory: state.searchHistory }),
    }
  )
);
