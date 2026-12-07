import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/DevicesPage/DevicePagination.css";

// Device Pagination component
function DevicePagination({
  currentPage,
  totalDevices,
  pageSize,
  onPageChange
}) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalDevices / pageSize)
  );

  const start = totalDevices === 0
    ? 0
    : (currentPage - 1) * pageSize + 1;

  const end = Math.min(
    currentPage * pageSize,
    totalDevices
  );

  return (
    <div className="device-pagination">

      <p>
        Showing {start} - {end} of {totalDevices} devices
      </p>

      <div className="device-pagination-buttons">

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

export default DevicePagination;