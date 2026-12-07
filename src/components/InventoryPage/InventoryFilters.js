import React from "react";
import { Search } from "lucide-react";

import {
  inventoryCategories
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryFilters.css";

// Inventory Filters component
function InventoryFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  onReset
}) {

  return (
    <div className="inventory-filters">

      <div className="inventory-search">

        <Search size={18} />

        <input
          type="search"
          placeholder="Search by part, ID, or supplier..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />

      </div>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >

        <option value="all">All Categories</option>

        {inventoryCategories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}

      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filter by stock status"
      >

        <option value="all">All Stock Statuses</option>
        <option value="In Stock">In Stock</option>
        <option value="Low Stock">Low Stock</option>
        <option value="Out of Stock">Out of Stock</option>

      </select>

      <button
        className="inventory-reset-button"
        onClick={onReset}
      >
        Reset
      </button>

    </div>
  );
}

export default InventoryFilters;