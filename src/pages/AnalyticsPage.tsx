import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import { useNotesStore } from "@/store/notes/useNotesStore";
import SummaryCardGroup from "@/components/analytics/SummaryCardGroup";
import AnalyticsJobList from "@/components/analytics/AnalyticsJobList";
import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "@/api/jobs";

const AnalyticsPage = () => {
  const bookmark = useBookmarkStore((state) => state.bookmark);
  const applied = useAppliedStore((state) => state.applied);
  const jobNotes = useNotesStore((state) => state.jobNotes);

  const { data, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  const bookmarkCount = bookmark.length;
  const appliedCount = applied.length;
  const jobNotesCount = Object.keys(jobNotes).length;

  console.log(data);

  const appliedSlug = applied.map((j) => j.slug);
  const filteredJobs = data?.filter((j) => appliedSlug.includes(j.slug));

  console.log(applied);
  console.log(filteredJobs);

  // Berechnung im paren/custom hook appliedAt (date)

  return (
    <>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <SummaryCardGroup
          bookmarkCount={bookmarkCount}
          appliedCount={appliedCount}
          jobNotesCount={jobNotesCount}
        />
      </div>

      <div className="mt-12 border p-4 rounded-xl">
        <AnalyticsJobList appliedJobs={filteredJobs ?? []} />
      </div>
    </>
  );
};
export default AnalyticsPage;
