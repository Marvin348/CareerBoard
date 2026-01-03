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
import AnalyticsNotes from "@/components/analytics/AnalyticsNotes";
import { sliceWithHidden } from "@/utils/sliceWithHidden";
import ErrorMessage from "@/components/ErrorMessage";

const AnalyticsPage = () => {
  const bookmark = useBookmarkStore((state) => state.bookmark);
  const applied = useAppliedStore((state) => state.applied);
  const jobNotes = useNotesStore((state) => state.jobNotes);
  const searchHistory = useSearchHistoryStore((state) => state.searchHistory);

  const { data, isLoading, error } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  if (isLoading || !data)
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="size-8 text-custom" />
      </div>
    );

  if (error) {
    return <ErrorMessage />;
  }

  const appliedSlug = applied.map((j) => j.slug);
  const filteredAppliedJobs = data?.filter((j) => appliedSlug.includes(j.slug));
  const appliedSlice = sliceWithHidden(filteredAppliedJobs ?? [], 5);

  const filteredBookmarkJobs = data?.filter((j) => bookmark.includes(j.slug));
  const bookmarksSlice = sliceWithHidden(filteredBookmarkJobs ?? [], 5);

  const jobWithNotes = data
    ?.map((j) => {
      const notesForJob = jobNotes.filter((note) => note.slug === j.slug);

      if (notesForJob.length === 0) {
        return null;
      }

      return {
        slug: j.slug,
        company_name: j.company_name,
        location: j.location,
        title: j.title,
        notes: notesForJob,
      };
    })
    .filter((j) => j !== null);

  const notesSlice = sliceWithHidden(jobWithNotes, 3);

  console.log(bookmarksSlice);
  console.log("jobWithNotes", jobWithNotes);

  return (
    <>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <SummaryCardGroup
          bookmark={bookmark}
          applied={applied}
          jobNotes={jobNotes}
        />
      </div>

      <section className="mt-12 flex flex-col md:flex-row justify-between gap-6">
        <div className="w-full border p-4 rounded-xl">
          <AnalyticsJobList data={appliedSlice} type="applied" />
        </div>

        <div className="w-full border p-4 rounded-xl">
          <AnalyticsJobList data={bookmarksSlice} type="bookmarked" />
        </div>
      </section>

      <section className="mt-6 w-full border p-4 rounded-xl">
        <TopSearches searchHistory={searchHistory.slice(0, 5)} />
      </section>

      <section className="mt-6 w-full border rounded-xl p-4 mb-4">
        <AnalyticsNotes data={notesSlice} />
      </section>
    </>
  );
};
export default AnalyticsPage;
