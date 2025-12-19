import JobCard from "@/components/job/JobCard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchJobSlug } from "@/api/jobs";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { PencilLine } from "lucide-react";
import JobInfo from "@/components/job/JobInfo";
import JobNoteModal from "@/components/note/JobNoteModal";
import { useState } from "react";
import { useNotesStore } from "@/store/notes/useNotesStore";
import JobNoteDisplay from "@/components/note/JobNoteDisplay";

const DetailsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const jobNotes = useNotesStore((state) => state.jobNotes);

  const { slug } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["job", slug],
    queryFn: () => fetchJobSlug(slug!),
    enabled: !!slug,
  });

  if (isLoading || !data)
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );

  const note = jobNotes[data.slug] ?? "";

  console.log(slug);
  console.log(data);
  console.log(jobNotes);

  return (
    <div>
      {isModalOpen && (
        <JobNoteModal jobSlug={data.slug} onClose={() => setIsModalOpen(false)} />
      )}

      <div className="my-6 ">
        <div>{data && <JobCard job={data} variant="details" />}</div>
        <div className="w-full sm:max-w-110 mt-4 flex flex-col sm:flex-row  gap-4">
          <Button className="w-full rounded-full bg-custom hover:bg-custom/95">
            Schnellbewerbung
          </Button>
          <Button
            className="sm:w-30 rounded-full bg-custom hover:bg-custom/95"
            onClick={() => setIsModalOpen(true)}
          >
            Notiz <PencilLine />
          </Button>
        </div>
      </div>

      <div>
        <JobNoteDisplay note={note} />
      </div>

      <div className="my-8">
        <JobInfo job={data} />
      </div>
    </div>
  );
};
export default DetailsPage;
