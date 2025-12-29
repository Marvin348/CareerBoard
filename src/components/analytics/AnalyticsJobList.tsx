import type { Job } from "@/api/jobs";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import AnalyticsJobCard from "@/components/analytics/AnalyticsJobCard";
import { HEADING_BY_TYPE } from "@/constants/analytics-headings";
import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";

type AnalyticsJobListProps = {
  data: Job[];
  type: "applied" | "bookmarked" | "jobNotes";
};

const AnalyticsJobList = ({ data, type }: AnalyticsJobListProps) => {
  const removeApplied = useAppliedStore((state) => state.removeApplied);
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark);

  const REMOVE_BY_TYPE = {
    applied: removeApplied,
    bookmarked: removeBookmark,
    jobNotes: removeBookmark,
  } as const;

  const handleRemove = (slug: string) => {
    if (!type) return;
    REMOVE_BY_TYPE[type](slug);
  };

  return (
    <>
      <h3 className="font-semibold text-lg">{HEADING_BY_TYPE[type]}</h3>
      <div className="grid grid-cols-1 gap-4 mt-4">
        {data.map((j) => (
          <div key={j.slug} className="flex justify-between gap-4">
            <AnalyticsJobCard job={j} onRemove={() => handleRemove(j.slug)} />
          </div>
        ))}
      </div>
    </>
  );
};
export default AnalyticsJobList;
