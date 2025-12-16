import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEffect } from "react";

type PaginationProps = {
  currentPage: number;
  prev: () => void;
  next: () => void;
  totalPages: number;
  setCurrentPage: (value: number) => void;
};
const Pagination = ({
  currentPage,
  prev,
  next,
  totalPages,
  setCurrentPage,
}: PaginationProps) => {


  return (
    <div className="flex items-center gap-2">
      <Button
        size="icon"
        variant="outline"
        onClick={prev}
        disabled={currentPage === 1}
      >
        <ArrowLeft />
      </Button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Button
          key={page}
          onClick={() => setCurrentPage(page)}
          variant="outline"
          className={`flex items-center justify-center size-8 rounded-full border-none transform ease-in-out duration-100 hover:bg-custom hover:text-white ${
            page === currentPage ? "bg-custom text-white" : ""
          }`}
        >
          {page}
        </Button>
      ))}

      <Button
        size="icon"
        variant="outline"
        onClick={next}
        disabled={currentPage === totalPages}
      >
        <ArrowRight />
      </Button>
    </div>
  );
};
export default Pagination;
