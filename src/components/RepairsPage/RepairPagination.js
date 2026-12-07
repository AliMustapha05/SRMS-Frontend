import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/RepairsPage/RepairPagination.css";

// Repair Pagination component
function RepairPagination({
  currentPage,
  totalRepairs,
  pageSize,
  onPageChange
}) {

  const totalPages = Math.max(
    1,
    Math.ceil(totalRepairs / pageSize)
  );

  const start = totalRepairs === 0
    ? 0
    : (currentPage - 1) * pageSize + 1;

  const end = Math.min(
    currentPage * pageSize,
    totalRepairs
  );

  return (
    <div className="repair-pagination">

      <p>
        Showing {start} - {end} of {totalRepairs} repair tickets
      </p>

      <div className="repair-pagination-buttons">

        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className={
              currentPage === index + 1 ? "active" : ""
            }
            onClick={() => onPageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>

      </div>

    </div>
  );
}

export default RepairPagination;