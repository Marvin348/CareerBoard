import type { Job } from "@/api/jobs";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import AnalyticsJobCard from "@/components/analytics/AnalyticsJobCard";
import { HEADING_BY_TYPE } from "@/constants/analytics-headings";
import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
import EmptyState from "@/components/EmptyState";
import type { SliceResult } from "@/utils/sliceWithHidden";

type AnalyticsJobListProps = {
  data: SliceResult<Job>;
  type: "applied" | "bookmarked";
};

const AnalyticsJobList = ({ data, type }: AnalyticsJobListProps) => {
  const removeApplied = useAppliedStore((state) => state.removeApplied);
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark);

  const REMOVE_BY_TYPE = {
    applied: removeApplied,
    bookmarked: removeBookmark,
  } as const;

  const handleRemove = (slug: string) => {
    if (!type) return;
    REMOVE_BY_TYPE[type](slug);
  };

  return (
    <>
      <h3 className="font-bold text-lg">{HEADING_BY_TYPE[type]}</h3>
      {data.visible.length === 0 ? (
        <EmptyState label={type === "applied" ? "Bewerbungen" : "Bookmarks"} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 mt-4">
            {data.visible.map((j) => (
              <div key={j.slug} className="flex justify-between gap-4">
                <AnalyticsJobCard
                  job={j}
                  onRemove={() => handleRemove(j.slug)}
                />
              </div>
            ))}
          </div>

          {data.hiddenCount > 0 && (
            <p className="mt-2 font-medium text-sm text-center">+{data.hiddenCount} weitere</p>
          )}
        </>
      )}
    </>
  );
};
export default AnalyticsJobList;
