import type { Job } from "@/api/jobs";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Applied = {
  slug: string;
  appliedAt: string;
};

type AppliedStore = {
  applied: Applied[];
  apply: (job: Job) => void;
};

export const useAppliedStore = create<AppliedStore>()(
  persist(
    (set) => ({
      applied: [],
      apply: (job) =>
        set((state) => {
          const exists = state.applied.find((item) => item.slug === job.slug);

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
    }),
    {
      name: "Applied",
      partialize: (state) => ({ applied: state.applied }),
    }
  )
);
