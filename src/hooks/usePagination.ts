import type { Job } from "@/api/jobs";
import { useState } from "react";

export const usePagination = (filteredJobs: Job[]) => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const pageData = filteredJobs.slice(startIndex, endIndex);

  return { currentPage, setCurrentPage, totalPages, pageData };
};
