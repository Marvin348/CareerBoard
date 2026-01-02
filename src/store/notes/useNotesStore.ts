import { create } from "zustand";
import { persist } from "zustand/middleware";

export type JobNote = {
  slug: string;
  note: string;
  createdAt: string;
};

type NotesStore = {
  jobNotes: JobNote[];
  setJobNote: (slug: string, note: string) => void;
  removeJobNote: (slug: string) => void;
  removeSingleJobNote: (createdAt: string) => void;
};

export const useNotesStore = create<NotesStore>()(
  persist(
    (set) => ({
      jobNotes: [],

      setJobNote: (slug, note) =>
        set((state) => ({
          jobNotes: [
            ...state.jobNotes,
            { slug, note, createdAt: new Date().toISOString() },
          ],
        })),

      removeJobNote: (slug) =>
        set((state) => ({
          jobNotes: state.jobNotes.filter((n) => n.slug !== slug),
        })),

      removeSingleJobNote: (createdAt) =>
        set((state) => ({
          jobNotes: state.jobNotes.filter((n) => n.createdAt !== createdAt),
        })),
    }),
    {
      name: "JobNotes",
      partialize: (state) => ({ jobNotes: state.jobNotes }),
    }
  )
);
