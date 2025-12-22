import { jobs } from "@/mock/jobs.data";

export type Job = {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  remote: boolean;
  work_type: "Vollzeit" | "Teilzeit" | "Aushilfe" | "Student" | "Selbstständig";
  career_level:
    | "Praktikant"
    | "Berufseinsteiger"
    | "Mit Berufserfahrung"
    | "Manager"
    | "Geschäftsführer";
  tags: string[];
  short_intro: string;
  responsibilities: string[];
  qualifications: string[];
  benefits?: string[];
  posted_at: string;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchJobs = async (): Promise<Job[]> => {
  await wait(500);
  return jobs;
};

export const fetchJobSlug = async (slug: string): Promise<Job> => {
  await wait(500);

  const job = jobs.find((j) => j.slug === slug);

  if (!job) {
    throw new Error("Job not found");
  }

  return job;
};

// export const fetchJobs = async (): Promise<Job[]> => {
//   const res = await fetch(JOB_URL);
//   if (!res.ok) {
//     throw new Error("Failed to fetch jobs");
//   }

//   const data = await res.json();
//   return data.data;
// };

// export const fetchJobSlug = async (slug: string | undefined): Promise<Job> => {
//   if (!slug) throw new Error("Slug is required");

//   const res = await fetch(`${JOB_URL}/${slug}`);
//   if (!res.ok) {
//     throw new Error("Faild to fetch slug");
//   }

//   const data = await res.json();
//   return data.data;
// };
