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
    }),
    {
      name: "JobNotes",
      partialize: (state) => ({ jobNotes: state.jobNotes }),
    }
  )
);
