import { SUMMARY_CARD } from "@/constants/summary-card";

type SummaryCardGroupProps = {
  bookmarkCount: number;
  appliedCount: number;
  jobNotesCount: number;
};

const SummaryCardGroup = ({
  bookmarkCount,
  appliedCount,
  jobNotesCount,
}: SummaryCardGroupProps) => {
  const values = {
    bookmark: bookmarkCount,
    applied: appliedCount,
    jobNotes: jobNotesCount,
  };

  return (
    <>
      {SUMMARY_CARD.map(({ key, label, meta, icon: Icon }) => (
        <div key={key} className="rounded-xl p-4 border-3 border-custom">
          <p className="text-sm font-medium">{label}</p>
          <div className="my-2 flex items-center justify-between">
            <h3 className="font-semibold text-2xl">{values[key]}</h3>
            <Icon className="size-7" />
          </div>
          <p className="text-xs text-muted-foreground font-medium">{meta}</p>
        </div>
      ))}
    </>
  );
};
export default SummaryCardGroup;
