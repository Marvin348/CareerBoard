import type { Job } from "@/api/jobs";
import JobCard from "@/components/job/JobCard";
import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";

type JobListProps = {
  jobs: Job[];
  searchParams: { job: string; location: string };
};

const JobList = ({ jobs, searchParams }: JobListProps) => {
  const bookmark = useBookmarkStore((state) => state.bookmark);
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  console.log(bookmark);

  if (jobs.length === 0) {
    return (
      <div>
        Es wurden keine Jobs für die Suche{" "}
        <span className="font-bold text-gray-800">{searchParams.job}</span> in{" "}
        <span className="font-bold text-gray-800">{searchParams.location}</span>{" "}
        gefunden.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {jobs?.map((job) => (
        <JobCard
          key={job.slug}
          job={job}
          bookmark={() => toggleBookmark(job.slug)}
          isBookmarked={bookmark.includes(job.slug)}
        />
      ))}
    </div>
  );
};
export default JobList;
