import React from "react";
import { Search } from "lucide-react";

import {
  technicianRoles
} from "../../data/techniciansData";

import "../../styles/TechniciansPage/TechnicianFilters.css";

// Technician Filters component
function TechnicianFilters({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
  onReset
}) {
  return (
    <div className="technician-filters">

      <div className="technician-search">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        aria-label="Filter by role"
      >

        <option value="all">All Roles</option>

        {technicianRoles.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}

      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        aria-label="Filter by status"
      >

        <option value="all">All Statuses</option>
        <option value="Online">Online</option>
        <option value="Offline">Offline</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>

      </select>

      <button
        className="technician-reset-button"
        onClick={onReset}
      >
        Reset
      </button>

    </div>
  );
}

export default TechnicianFilters;