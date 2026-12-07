import React from "react";

import {
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Inventory Pagination component
function InventoryPagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange
}) {

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  const start = totalItems === 0
    ? 0
    : (currentPage - 1) * pageSize + 1;

  const end = Math.min(
    currentPage * pageSize,
    totalItems
  );

  return (
    <div className="inventory-pagination">

      <p>
        Showing {start} - {end} of {totalItems} parts
      </p>

      <div className="inventory-pagination-buttons">

        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (

          <button
            key={page}
            className={
              currentPage === page ? "active" : ""
            }
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>

        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>

      </div>

    </div>
  );
}

export default InventoryPagination;