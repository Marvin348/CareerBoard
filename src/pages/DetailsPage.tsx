import JobCard from "@/components/job/JobCard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchJobSlug } from "@/api/jobs";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { PencilLine } from "lucide-react";
import JobInfo from "@/components/job/JobInfo";

const DetailsPage = () => {
  const { slug } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["job", slug],
    queryFn: () => fetchJobSlug(slug!),
    enabled: !!slug,
  });

  if (isLoading)
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-6" />
      </div>
    );

  console.log(slug);
  console.log(data);

  return (
    <div>
      <div className="my-6 ">
        <div>{data && <JobCard job={data} variant="details" />}</div>
        <div className="w-150 mt-4 flex items-center justify-start gap-4">
          <Button size="lg" className="flex-1 rounded-full bg-custom hover:bg-custom/95">
            Schnellbewerbung
          </Button>
          <Button size="icon-lg" className="w-30 rounded-full bg-custom hover:bg-custom/95">
            Notiz <PencilLine />
          </Button>
        </div>
      </div>

      <div>
        <JobInfo job={data} />
      </div>
    </div>
  );
};
export default DetailsPage;
