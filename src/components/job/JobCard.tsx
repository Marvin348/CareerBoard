import { Building2, Bookmark, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Job } from "@/api/jobs";
import { Link } from "react-router-dom";
import { useBookmarkStore } from "@/store/bookmark/useBookmarkStore";
useBookmarkStore;

type JobCardProps = {
  job: Job;
  variant: "list" | "details";
};

const JobCard = ({ job, variant }: JobCardProps) => {
  const { bookmark, toggleBookmark } = useBookmarkStore();
  const isBookmarked = bookmark.includes(job.slug);
  const { slug, title, location } = job;

  const bookmarkLabel = isBookmarked ? "Gemerkt" : "Job merken";

  return (
    <article
      className={`flex justify-between gap-4 rounded-xl p-4 hover:border-gray-400 ${
        variant === "details" ? "" : "border"
      }`}
    >
      <div className="flex items-center justify-center size-14 bg-gray-100 rounded-md shrink-0 ">
        <Building2 className="size-7 text-gray-600" />
      </div>

      <Link to={`/job-details/${slug}`} className="flex-1 min-w-0">
        {/* <div className="flex-1 min-w-0"> */}
        <h3
          className={`font-bold line-clamp-3 ${
            variant === "details" ? "text-2xl" : ""
          }`}
        >
          {title}
        </h3>
        <p className="flex items-center gap-2 text-sm font-medium text-wrap">
          {job.company_name}
        </p>
        <div className="text-sm">{location}</div>

        {job.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 my-2">
            {job.tags.map((tag) => (
              <div
                key={tag}
                className="bg-gray-200/70 text-xs py-1 px-2 rounded-full font-medium"
              >
                {tag}
              </div>
            ))}
          </div>
        )}

        {variant === "list" && (
          <p className="flex items-center gap-1 text-sm mt-2">
            <ChevronsRight className="text-blue-800 size-5 " /> Schnellbewerbung
          </p>
        )}

        {/* </div> */}
      </Link>

      <Button
        onClick={() => toggleBookmark(slug)}
        variant="outline"
        className={`shrink-0 rounded-full size-9 sm:w-auto ${
          isBookmarked ? "bg-custom hover:bg-custom/95 border-transparent" : ""
        }`}
      >
        <span className={`hidden sm:block ${isBookmarked && "text-white"}`}>
          {bookmarkLabel}
        </span>

        <Bookmark className={`${isBookmarked ? "text-white" : ""}`} />
      </Button>
    </article>
  );
};
export default JobCard;
