import React from "react";
import { Search } from "lucide-react";

import {
  repairStatuses,
  repairPriorities
} from "../../data/repairsData";

import "../../styles/RepairsPage/RepairFilters.css";

function RepairFilters({
  filters,
  technicians,
  onFilterChange,
  onReset
}) {
  return (
    <div className="repair-filters">

      <div className="repair-search">
        <Search size={17} />

        <input
          type="search"
          placeholder="Search by repair number, customer, phone or device..."
          value={filters.search}
          onChange={(e) =>
            onFilterChange("search", e.target.value)
          }
        />
      </div>

      <select
        aria-label="Repair status"
        value={filters.status}
        onChange={(e) =>
          onFilterChange("status", e.target.value)
        }
      >
        <option value="all">All Statuses</option>

        {repairStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        aria-label="Repair priority"
        value={filters.priority}
        onChange={(e) =>
          onFilterChange("priority", e.target.value)
        }
      >
        <option value="all">All Priorities</option>

        {repairPriorities.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>

      <select
        aria-label="Technician"
        value={filters.technician}
        onChange={(e) =>
          onFilterChange("technician", e.target.value)
        }
      >
        <option value="all">All Technicians</option>
        <option value="unassigned">Unassigned</option>

        {technicians.map((technician) => (
          <option
            key={technician.id}
            value={technician.id}
          >
            {technician.name}
          </option>
        ))}
      </select>

      <div className="repair-date-filter">

        <label>
          From
          <input
            type="date"
            value={filters.fromDate}
            max={filters.toDate || undefined}
            onChange={(e) =>
              onFilterChange("fromDate", e.target.value)
            }
          />
        </label>

        <label>
          To
          <input
            type="date"
            value={filters.toDate}
            min={filters.fromDate || undefined}
            onChange={(e) =>
              onFilterChange("toDate", e.target.value)
            }
          />
        </label>

      </div>

      <button
        className="repair-reset-button"
        onClick={onReset}
      >
        Reset
      </button>

    </div>
  );
}

export default RepairFilters;