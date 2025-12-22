import type { Job } from "@/api/jobs";
import type { Filter } from "@/store/filter/useFilterStore";

export const useFilteredJobs = (data: Job[], filter: Filter) =>
  data.filter((job) => {
    if (!filter) return true;

    const matchesCareer =
      !filter.career_level || job.career_level === filter.career_level;

    const matchesWorkType =
      !filter.work_type || job.work_type === filter.work_type;

    const matchesRemote =
      filter.remote === undefined || job.remote === filter.remote;

    const now = new Date();
    const jobDate = new Date(job.posted_at);

    let allowedMs = null;
    if (filter.published === "24h") {
      allowedMs = 24 * 60 * 60 * 1000;
    } else if (filter.published === "7d") {
      allowedMs = 7 * 24 * 60 * 60 * 1000;
    } else if (filter.published === "30d") {
      allowedMs = 30 * 24 * 60 * 60 * 1000;
    }

    const diff = now.getTime() - jobDate.getTime();

    const matchesDates =
      !filter.published || (allowedMs !== null && diff <= allowedMs);

    return matchesCareer && matchesWorkType && matchesRemote && matchesDates;
  });
