import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookmarkState = {
  bookmark: string[];
  toggleBookmark: (id: string) => void;
};

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmark: [],
      toggleBookmark: (id) => {
        const bookmark = get().bookmark;
        const exists = bookmark.includes(id);

        set({
          bookmark: exists
            ? bookmark.filter((b) => b !== id)
            : [...bookmark, id],
        });
      },
    }),
    { name: "bookmark", partialize: (state) => ({ bookmark: state.bookmark }) }
  )
);
