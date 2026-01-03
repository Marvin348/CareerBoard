import type { Job } from "@/api/jobs";
import type { SearchParams } from "@/store/search/useSearchStore";

export const useSearchJobs = (jobs: Job[], searchParams: SearchParams) => {
  const jobQuery = searchParams.job.toLowerCase();
  const locationQuery = searchParams.location.toLowerCase();

  return jobs.filter((j) => {
    if (!searchParams.job && !searchParams.location) return true;

    const matchesJob =
      j.title.toLowerCase().includes(jobQuery) ||
      j.company_name.toLowerCase().includes(jobQuery) ||
      j.slug.includes(jobQuery);

    const matchesLocation =
      !searchParams.location ||
      j.location.toLowerCase().includes(locationQuery);

    return matchesJob && matchesLocation;
  });
};
