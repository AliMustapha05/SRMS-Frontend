import React from "react";
import { Search, RotateCcw } from "lucide-react";

import { paymentMethods } from "../../data/billingData";

// Billing Filters component
function BillingFilters({
  activeTab,
  search,
  onSearchChange,
  filter,
  onFilterChange,
  onReset
}) {
  const options =
    activeTab === "invoices"
      ? ["Paid", "Partially Paid", "Unpaid"]
      : paymentMethods;

  return (
    <div className="billing-filters">
      <div className="billing-search">
        <Search size={18} />

        <input
          type="search"
          placeholder={
            activeTab === "invoices"
              ? "Search invoices, customers..."
              : "Search payments..."
          }
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
      >
        <option value="all">
          {activeTab === "invoices"
            ? "All Statuses"
            : "All Payment Methods"}
        </option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <button
        className="billing-reset-button"
        onClick={onReset}
      >
        <RotateCcw size={16} />
        Reset
      </button>
    </div>
  );
}

export default BillingFilters;