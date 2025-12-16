import { JOB_URL } from "@/constants/job-api";

export type Job = {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  remote: boolean;
  tags: string[];
};

export const fetchJobs = async (): Promise<Job[]> => {
  const res = await fetch(JOB_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data = await res.json();
  return data.data;
};
