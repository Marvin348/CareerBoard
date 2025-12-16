import { Building2, Bookmark, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Job } from "@/api/jobs";
import { Link } from "react-router-dom";

type JobCardProps = {
  job: Job;
  bookmark: () => void;
  isBookmarked: boolean;
};

const JobCard = ({ job, bookmark, isBookmarked }: JobCardProps) => {
  return (
    <article className="flex justify-between gap-4 border rounded-md p-2 hover:border-gray-400">
      <div className="flex items-center justify-center size-14 bg-gray-100 rounded-md shrink-0 ">
        <Building2 className="size-7 text-gray-600" />
      </div>

      <Link to={`/job-details/${job.slug}`} className="flex-1 min-w-0">
        {/* <div className="flex-1 min-w-0"> */}
        <p className="font-bold line-clamp-2">{job.title}</p>
        <h3 className="flex items-center gap-2 text-sm font-medium text-wrap">
          {job.company_name}
        </h3>
        <div className="text-sm">{job.location}</div>

        {job.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 my-2">
            {job.tags.map((tag) => (
              <div
                key={tag}
                className="bg-gray-200/70 text-xs p-1 rounded-md font-medium"
              >
                {tag}
              </div>
            ))}
          </div>
        )}
        <p className="flex items-center gap-1 text-sm mt-2">
          <ChevronsRight className="text-blue-800 size-5 " /> Schnellbewerbung
        </p>
        {/* </div> */}
      </Link>

      <Button
        onClick={bookmark}
        size="icon-sm"
        variant="outline"
        className={`shrink-0 ${
          isBookmarked ? "bg-custom hover:bg-custom/95 border-transparent" : ""
        }`}
      >
        <Bookmark className={`${isBookmarked ? "text-white" : ""}`} />
      </Button>
    </article>
  );
};
export default JobCard;
