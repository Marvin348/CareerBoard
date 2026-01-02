import type { JobWithNotes } from "@/types/analytics";
import AnalyticsNoteCard from "@/components/analytics/AnalyticsNoteCard";
import { useNotesStore } from "@/store/notes/useNotesStore";
import AnalyticsNotesJobCard from "@/components/analytics/AnalyticsNotesJobCard";
import EmptyState from "@/components/EmptyState";
import type { SliceResult } from "@/utils/sliceWithHidden";

type AnalyticsNotesProps = {
  data: SliceResult<JobWithNotes>;
};

const AnalyticsNotes = ({ data }: AnalyticsNotesProps) => {
  const removeJobNote = useNotesStore((state) => state.removeJobNote);
  const removeSingleJobNote = useNotesStore(
    (state) => state.removeSingleJobNote
  );

  return (
    <div>
      <h3 className="font-bold text-lg">Notizen</h3>
      {data.visible.length === 0 ? (
        <EmptyState label="Notizen" />
      ) : (
        <>
          <div>
            {data.visible.map((j) => (
              <div key={j.slug} className="mb-8 mt-4">
                <div className="flex gap-4">
                  <AnalyticsNotesJobCard
                    job={j}
                    onRemove={() => removeJobNote(j.slug)}
                  />
                </div>

                <div className="mt-4 border rounded-xl">
                  {j.notes.map((n) => (
                    <div
                      key={n.createdAt}
                      className="flex items-center justify-between gap-2 border-b last:border-b-0 p-2"
                    >
                      <AnalyticsNoteCard
                        notes={n}
                        onRemove={() => removeSingleJobNote(n.createdAt)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {data.hiddenCount > 0 && (
            <p className="mt-2 font-medium text-sm text-center">
              +{data.hiddenCount} weitere
            </p>
          )}
        </>
      )}
    </div>
  );
};
export default AnalyticsNotes;
