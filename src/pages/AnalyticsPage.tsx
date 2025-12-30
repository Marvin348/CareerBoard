import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import { useNotesStore } from "@/store/notes/useNotesStore";
import SummaryCardGroup from "@/components/analytics/SummaryCardGroup";
import AnalyticsJobList from "@/components/analytics/AnalyticsJobList";
import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "@/api/jobs";
import { Spinner } from "@/components/ui/spinner";
import TopSearches from "@/components/analytics/TopSearches";
import { useSearchHistoryStore } from "@/store/searchHistory/useSearchHistoryStore";

const AnalyticsPage = () => {
  const bookmark = useBookmarkStore((state) => state.bookmark);
  const applied = useAppliedStore((state) => state.applied);
  const jobNotes = useNotesStore((state) => state.jobNotes);
  const searchHistory = useSearchHistoryStore((state) => state.searchHistory);

  const { data, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  const appliedSlug = applied.map((j) => j.slug);
  const filteredJobs = data?.filter((j) => appliedSlug.includes(j.slug));

  const filteredBookmarks = data?.filter((j) => bookmark.includes(j.slug));

  if (isLoading || !data)
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner className="size-8 text-custom" />
      </div>
    );

  return (
    <>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <SummaryCardGroup
          bookmark={bookmark}
          applied={applied}
          jobNotes={jobNotes}
        />
      </div>

      <div className="mt-12 flex flex-col md:flex-row justify-between gap-6">
        <div className="w-full border p-4 rounded-xl">
          <AnalyticsJobList data={filteredJobs ?? []} type="applied" />
        </div>

        <div className="w-full border p-4 rounded-xl">
          <AnalyticsJobList data={filteredBookmarks ?? []} type="bookmarked" />
        </div>
      </div>

      <div className="mt-6 w-full border p-4 rounded-xl">
        <TopSearches searchHistory={searchHistory} />
      </div>
    </>
  );
};
export default AnalyticsPage;
