import React from "react";

import {
  Eye,
  Pencil
} from "lucide-react";

import {
  getTechnicianWorkload
} from "../../data/techniciansData";

import "../../styles/EmployeesPage/EmployeeTable.css";

// Employee Table component
function EmployeeTable({
  employees,
  selectedId,
  onView,
  onEdit,
  onToggleActive
}) {
  // Get initials from a full name
  const getInitials = (name) => {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Role</th>
            <th>Contact</th>
            <th>Workload</th>
            <th>Availability</th>
            <th>Account</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => {
            const isTechnician =
              employee.role === "Technician";

            const workload = isTechnician
              ? getTechnicianWorkload(employee.id)
              : 0;

            const percentage = employee.capacity
              ? Math.min(
                  100,
                  (workload / employee.capacity) * 100
                )
              : 0;

            return (
              <tr
                key={employee.id}
                className={
                  selectedId === employee.id
                    ? "employee-selected-row"
                    : ""
                }
              >
                <td>
                  <div className="employee-profile">
                    <div className="employee-avatar">
                      {getInitials(employee.name)}
                    </div>

                    <div>
                      <button
                        className="employee-name-button"
                        onClick={() => onView(employee)}
                      >
                        {employee.name}
                      </button>

                      <small>{employee.id}</small>
                    </div>
                  </div>
                </td>

                <td>
                  <span
                    className={`employee-role ${
                      employee.role.toLowerCase()
                    }`}
                  >
                    {employee.role}
                  </span>

                  {isTechnician &&
                    employee.specialization ===
                      "Senior Technician" && (
                      <small>Senior Technician</small>
                    )}
                </td>

                <td>
                  <strong>{employee.email}</strong>
                  <small>{employee.phone}</small>
                </td>

                <td>
                  {isTechnician ? (
                    <div className="employee-workload">
                      <span>
                        {workload} / {employee.capacity}
                      </span>

                      <div className="employee-progress">
                        <div
                          style={{
                            width: `${percentage}%`
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="employee-muted">
                      —
                    </span>
                  )}
                </td>

                <td>
                  <span
                    className={`employee-availability ${
                      employee.status.toLowerCase()
                    }`}
                  >
                    <span />
                    {employee.status}
                  </span>
                </td>

                <td>
                  <button
                    className={`employee-toggle ${
                      employee.active ? "active" : ""
                    }`}
                    disabled={employee.id === "EMP-001"}
                    onClick={() =>
                      onToggleActive(employee.id)
                    }
                    aria-label="Toggle account status"
                    aria-pressed={employee.active}
                  >
                    <span />
                  </button>

                  <small>
                    {employee.active
                      ? "Active"
                      : "Inactive"}
                  </small>
                </td>

                <td>
                  <div className="employee-actions">
                    <button
                      title="View Employee"
                      aria-label="View Employee"
                      onClick={() => onView(employee)}
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      title="Edit Employee"
                      aria-label="Edit Employee"
                      onClick={() => onEdit(employee)}
                    >
                      <Pencil size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}

          {employees.length === 0 && (
            <tr>
              <td colSpan={7} className="employee-empty">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}

export default EmployeeTable;