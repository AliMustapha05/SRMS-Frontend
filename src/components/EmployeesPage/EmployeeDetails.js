import React from "react";

import {
  X,
  UserRound,
  Pencil,
  ShieldCheck,
  Wrench
} from "lucide-react";

import {
  employeePermissions
} from "../../data/employeesData";

import {
  getTechnicianRepairs,
  getTechnicianWorkload,
  getWorkloadPercentage
} from "../../data/techniciansData";

import "../../styles/EmployeesPage/EmployeeDetails.css";

// Employee Details component
function EmployeeDetails({
  employee,
  onClose,
  onEdit
}) {
  if (!employee) return null;

  const isTechnician =
    employee.role === "Technician";

  const repairs = isTechnician
    ? getTechnicianRepairs(employee.id)
    : [];

  const workload = isTechnician
    ? getTechnicianWorkload(employee.id)
    : 0;

  const completed = repairs.filter(
    (repair) => repair.status === "Completed"
  ).length;

  const percentage = isTechnician
    ? getWorkloadPercentage(employee)
    : 0;

  const information = [
    { label: "Employee ID", value: employee.id },
    { label: "Email", value: employee.email },
    { label: "Phone", value: employee.phone },
    { label: "Role", value: employee.role },
    {
      label: "Account Status",
      value: employee.active ? "Active" : "Inactive"
    },
    {
      label: "Availability",
      value: employee.status
    }
  ];

  return (
    <aside className="employee-details">

      <div className="employee-details-header">
        <h3>Employee Details</h3>

        <button
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>
      </div>

      <div className="employee-details-profile">
        <div className="employee-large-avatar">
          <UserRound size={32} />
        </div>

        <h2>{employee.name}</h2>

        <span
          className={`employee-role ${
            employee.role.toLowerCase()
          }`}
        >
          {employee.role}
        </span>

        <p>
          {employee.active
            ? "Active Account"
            : "Inactive Account"}
        </p>
      </div>

      <section className="employee-details-section">
        <h4>Personal Information</h4>

        {information.map((item) => (
          <div
            className="employee-detail-row"
            key={item.label}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>

      <section className="employee-details-section">
        <h4>
          <ShieldCheck size={17} />
          Role Permissions
        </h4>

        <p className="employee-permission-text">
          {employeePermissions[employee.role]}
        </p>
      </section>

      {isTechnician && (
        <>
          <section className="employee-details-section">
            <h4>
              <Wrench size={17} />
              Technician Workload
            </h4>

            <div className="employee-detail-row">
              <span>Specialization</span>

              <strong>
                {employee.specialization || "Technician"}
              </strong>
            </div>

            <div className="employee-workload-circle">
              <div
                className="employee-workload-ring"
                style={{
                  background: `conic-gradient(
                    #0879ed ${Math.min(percentage, 100)}%,
                    #e3eaf4 0
                  )`
                }}
              >
                <div>
                  <strong>{percentage}%</strong>
                  <small>Workload</small>
                </div>
              </div>
            </div>

            <div className="employee-detail-row">
              <span>Assigned Repairs</span>
              <strong>{workload}</strong>
            </div>

            <div className="employee-detail-row">
              <span>Maximum Capacity</span>
              <strong>{employee.capacity}</strong>
            </div>

            <div className="employee-detail-row">
              <span>Available Capacity</span>

              <strong>
                {Math.max(
                  0,
                  employee.capacity - workload
                )}
              </strong>
            </div>

            <div className="employee-detail-row">
              <span>Completed Repairs</span>
              <strong>{completed}</strong>
            </div>
          </section>

          <section className="employee-details-section">
            <h4>Repair History</h4>

            {repairs.map((repair) => (
              <div
                className="employee-repair-item"
                key={repair.id}
              >
                <strong>{repair.id}</strong>
                <p>{repair.problem}</p>

                <span
                  className={`employee-repair-status ${
                    repair.status
                      .toLowerCase()
                      .replaceAll(" ", "-")
                  }`}
                >
                  {repair.status}
                </span>
              </div>
            ))}

            {repairs.length === 0 && (
              <p className="employee-muted">
                No repair tickets assigned.
              </p>
            )}
          </section>
        </>
      )}

      <button
        className="employee-primary-button employee-edit-full"
        onClick={() => onEdit(employee)}
      >
        <Pencil size={17} />
        Edit Employee
      </button>

    </aside>
  );
}

export default EmployeeDetails;