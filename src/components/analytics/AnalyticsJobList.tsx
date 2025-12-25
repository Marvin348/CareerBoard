import type { Job } from "@/api/jobs";
import { useAppliedStore } from "@/store/applied/useAppliedStore";
import AnalyticsJobCard from "./AnalyticsJobCard";
type AnalyticsJobListProps = {
  appliedJobs: Job[];
};

const AnalyticsJobList = ({ appliedJobs }: AnalyticsJobListProps) => {
  const removeApplied = useAppliedStore((state) => state.removeApplied);

  return (
    <>
      <h3 className="font-semibold text-lg">Letzte Bewerbungen</h3>
      <div className="grid grid-cols-1 gap-4 mt-4">
        {appliedJobs.map((j) => (
          <div key={j.slug} className="flex justify-between gap-4">
            <AnalyticsJobCard job={j} onRemove={() => removeApplied(j.slug)} />
          </div>
        ))}
      </div>
    </>
  );
};
export default AnalyticsJobList;
