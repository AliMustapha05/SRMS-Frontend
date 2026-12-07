import React from "react";

import {
  Search,
  RotateCcw
} from "lucide-react";

import {
  employeeRoles
} from "../../data/employeesData";

// Employee Filters component
function EmployeeFilters({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus,
  onReset
}) {
  return (
    <div className="employee-filters">

      <div className="employee-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="all">All Roles</option>

        {employeeRoles.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">All Statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="Online">Online</option>
        <option value="Offline">Offline</option>
      </select>

      <button
        className="employee-secondary-button"
        onClick={onReset}
      >
        <RotateCcw size={16} />
        Reset
      </button>

    </div>
  );
}

export default EmployeeFilters;