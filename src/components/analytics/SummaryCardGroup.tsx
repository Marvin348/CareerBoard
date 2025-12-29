import { SUMMARY_CARD } from "@/constants/summary-card";
import { useTimeAgo } from "@/hooks/useTimeAgo";
import type { Applied } from "@/store/applied/useAppliedStore";
import type { JobNote } from "@/store/notes/useNotesStore";

type SummaryCardGroupProps = {
  bookmark: string[];
  applied: Applied[];
  jobNotes: JobNote[];
};

const SummaryCardGroup = ({
  bookmark,
  applied,
  jobNotes,
}: SummaryCardGroupProps) => {
  const bookmarkCount = bookmark.length;
  const appliedCount = applied.length;
  const jobNotesCount = jobNotes.length;

  const jobNotesTimeAgo = useTimeAgo(jobNotes);
  const appliedTimeAgo = useTimeAgo(applied);

  const values = {
    bookmark: bookmarkCount,
    applied: appliedCount,
    jobNotes: jobNotesCount,
  };

  return (
    <>
      {SUMMARY_CARD.map(({ key, label, meta, icon: Icon }) => {
        const metaByKey = {
          bookmark: meta,
          applied: `${meta} ${appliedTimeAgo}`,
          jobNotes: `${meta} ${jobNotesTimeAgo}`,
        } as const;

        return (
          <div key={key} className="rounded-xl p-4 border-3 border-custom">
            <p className="text-sm font-medium">{label}</p>
            <div className="my-2 flex items-center justify-between">
              <h3 className="font-semibold text-2xl">{values[key]}</h3>
              <Icon className="size-7" />
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {metaByKey[key]}
            </p>
          </div>
        );
      })}
    </>
  );
};
export default SummaryCardGroup;
