import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import { useNotesStore } from "@/store/notes/useNotesStore";
import SummaryCardGroup from "@/components/analytics/SummaryCardGroup";

const AnalyticsPage = () => {
  const bookmark = useBookmarkStore((state) => state.bookmark);
  const applied = useAppliedStore((state) => state.applied);
  const jobNotes = useNotesStore((state) => state.jobNotes);

  const bookmarkCount = bookmark.length;
  const appliedCount = applied.length;
  const jobNotesCount = Object.keys(jobNotes).length;

  return (
    <>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <SummaryCardGroup
          bookmarkCount={bookmarkCount}
          appliedCount={appliedCount}
          jobNotesCount={jobNotesCount}
        />
      </div>
    </>
  );
};
export default AnalyticsPage;
