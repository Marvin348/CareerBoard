import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookmarkState = {
  bookmark: string[];
  toggleBookmark: (slug: string) => void;
  removeBookmark: (slug: string) => void;
};

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmark: [],
      toggleBookmark: (slug) => {
        const bookmark = get().bookmark;
        const exists = bookmark.includes(slug);

        set({
          bookmark: exists
            ? bookmark.filter((b) => b !== slug)
            : [...bookmark, slug],
        });
      },
      removeBookmark: (slug) =>
        set((state) => ({
          bookmark: state.bookmark.filter((b) => b !== slug),
        })),
    }),
    { name: "bookmark", partialize: (state) => ({ bookmark: state.bookmark }) }
  )
);
