import { create } from "zustand";
import { persist } from "zustand/middleware";

export type JobNotes = {
  [jobSlug: string]: string;
};

type NotesStore = {
  jobNotes: JobNotes;
  setJobNote: (jobSlug: string, note: string) => void;
};

export const useNotesStore = create<NotesStore>()(
  persist(
    (set) => ({
      jobNotes: {},

      setJobNote: (jobSlug, note) =>
        set((state) => ({
          jobNotes: { ...state.jobNotes, [jobSlug]: note },
        })),
    }),
    {
      name: "JobNotes",
      partialize: (state) => ({ jobNotes: state.jobNotes }),
    }
  )
);
