import type { Job } from "@/api/jobs";
import { Button } from "@/components/ui/button";
import { PencilLine } from "lucide-react";
import { useAppliedStore } from "@/store/applied/useAppliedStore";

type JobActionsProps = {
  onOpenNote: () => void;
  job: Job;
};

const JobActions = ({ onOpenNote, job }: JobActionsProps) => {
  const applied = useAppliedStore((state) => state.applied);
  const apply = useAppliedStore((state) => state.apply);

  const isApplied = applied.some(({ slug }) => slug === job.slug);
  
  console.log(isApplied)

  return (
    <>
      <Button className="w-full" onClick={() => apply(job)}>
        {isApplied ? "Beworben" : "Schnellbewerbung"}
      </Button>
      <Button className="sm:w-30" onClick={onOpenNote}>
        Notiz <PencilLine />
      </Button>
    </>
  );
};
export default JobActions;
