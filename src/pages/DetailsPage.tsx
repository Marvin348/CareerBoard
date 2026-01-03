import JobCard from "@/components/job/JobCard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchJobSlug } from "@/api/jobs";
import { Spinner } from "@/components/ui/spinner";
import JobInfo from "@/components/job/JobInfo";
import JobNoteModal from "@/components/note/JobNoteModal";
import { useState } from "react";
import { useNotesStore } from "@/store/notes/useNotesStore";
import JobNoteDisplay from "@/components/note/JobNoteDisplay";
import JobActions from "@/components/job/JobActions";
import ErrorMessage from "@/components/ErrorMessage";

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
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="size-8 text-custom" />
      </div>
    );

  if (error) {
    return <ErrorMessage />;
  }

  const selectedNotes = jobNotes.filter((n) => n.slug === slug) ?? [];


  return (
    <>
      {isModalOpen && (
        <JobNoteModal
          jobSlug={data.slug}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <section className="my-6 ">
        <div>{data && <JobCard job={data} variant="details" />}</div>
        <div className="w-full sm:max-w-110 mt-4 flex flex-col sm:flex-row  gap-4">
          <JobActions onOpenNote={() => setIsModalOpen(true)} job={data} />
        </div>
      </section>

      <div>
        <JobNoteDisplay selectedNotes={selectedNotes} />
      </div>

      <section className="my-8">
        <JobInfo job={data} />
      </section>
    </>
  );
};
export default DetailsPage;
