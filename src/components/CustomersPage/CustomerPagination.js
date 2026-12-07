import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/CustomersPage/CustomerPagination.css";

// Customer Pagination component
function CustomerPagination({
  currentPage,
  totalCustomers,
  pageSize,
  onPageChange
}) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalCustomers / pageSize)
  );

  const start = totalCustomers === 0
    ? 0
    : (currentPage - 1) * pageSize + 1;

  const end = Math.min(
    currentPage * pageSize,
    totalCustomers
  );

  return (
    <div className="customer-pagination">

      <div className="customer-pagination-buttons">

        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className={
              currentPage === index + 1 ? "active" : ""
            }
            onClick={() => onPageChange(index + 1)}
            aria-current={
              currentPage === index + 1 ? "page" : undefined
            }
          >
            {index + 1}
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

      <p>
        Showing {start} - {end} of {totalCustomers} customers
      </p>

    </div>
  );
}

export default CustomerPagination;