import React from "react";
import { Search } from "lucide-react";

import "../../styles/CustomersPage/CustomerFilters.css";

// Customer Filters component
function CustomerFilters({
  search,
  onSearchChange,
  whatsappFilter,
  onWhatsappChange,
  emailFilter,
  onEmailChange,
  onReset
}) {
  return (
    <div className="customer-filters">

      <div className="customer-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search by name, phone or email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        aria-label="Filter WhatsApp notifications"
        value={whatsappFilter}
        onChange={(e) => onWhatsappChange(e.target.value)}
      >
        <option value="all">WhatsApp: All</option>
        <option value="sent">WhatsApp: Sent</option>
        <option value="not-sent">WhatsApp: Not Sent</option>
      </select>

      <select
        aria-label="Filter email notifications"
        value={emailFilter}
        onChange={(e) => onEmailChange(e.target.value)}
      >
        <option value="all">Email: All</option>
        <option value="sent">Email: Sent</option>
        <option value="not-sent">Email: Not Sent</option>
      </select>

      <button
        className="customer-reset-button"
        onClick={onReset}
      >
        Reset
      </button>

    </div>
  );
}

export default CustomerFilters;