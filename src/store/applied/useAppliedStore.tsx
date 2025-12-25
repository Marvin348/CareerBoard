import type { Job } from "@/api/jobs";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Applied = {
  slug: string;
  appliedAt: string;
};

type AppliedStore = {
  applied: Applied[];
  apply: (job: Job) => void;
  removeApplied: (slug: string) => void;
};

export const useAppliedStore = create<AppliedStore>()(
  persist(
    (set) => ({
      applied: [],
      apply: (job) =>
        set((state) => {
          const exists = state.applied.find((j) => j.slug === job.slug);

          if (exists) {
            return state;
          }

          return {
            applied: [
              ...state.applied,
              { slug: job.slug, appliedAt: new Date().toISOString() },
            ],
          };
        }),

      removeApplied: (slug) =>
        set((state) => ({
          applied: state.applied.filter((j) => j.slug !== slug),
        })),
    }),
    {
      name: "Applied",
      partialize: (state) => ({ applied: state.applied }),
    }
  )
);
