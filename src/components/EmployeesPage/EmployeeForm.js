import React, { useState } from "react";

import {
  X,
  Eye,
  EyeOff
} from "lucide-react";

import {
  employeeRoles
} from "../../data/employeesData";

import {
  getTechnicianWorkload
} from "../../data/techniciansData";

import "../../styles/EmployeesPage/EmployeeForm.css";

// Employee Form component
function EmployeeForm({
  employee,
  employees,
  onClose,
  onSave
}) {
  const isEditing = Boolean(employee);

  const [formData, setFormData] = useState({
    name: employee?.name || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
    role: employee?.role || "Technician",
    specialization:
      employee?.specialization || "Technician",
    capacity: employee?.capacity || 6,
    active: employee?.active ?? true,
    password: ""
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  const isTechnician =
    formData.role === "Technician";

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));

    setError("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const duplicateEmail = employees.some(
      (item) =>
        item.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        item.id !== employee?.id
    );

    if (duplicateEmail) {
      setError("This email address is already registered.");
      return;
    }

    if (
      (!isEditing || formData.password) &&
      formData.password.length < 8
    ) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (
      isTechnician &&
      (
        !Number.isInteger(Number(formData.capacity)) ||
        Number(formData.capacity) < 1
      )
    ) {
      setError("Repair capacity must be a positive integer.");
      return;
    }

    if (
      isEditing &&
      employee.role === "Technician" &&
      isTechnician &&
      Number(formData.capacity) <
        getTechnicianWorkload(employee.id)
    ) {
      setError(
        "Capacity cannot be lower than the current workload."
      );
      return;
    }

    // Password is not stored during the frontend phase.
    const employeeData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      role: formData.role,
      active: formData.active,

      ...(isTechnician
        ? {
            capacity: Number(formData.capacity),
            specialization: formData.specialization
          }
        : {})
    };

    onSave(employeeData);
  };

  return (
    <div className="employee-modal-overlay">
      <div
        className="employee-modal"
        role="dialog"
        aria-modal="true"
        aria-label={
          isEditing ? "Edit Employee" : "Add Employee"
        }
      >
        <div className="employee-modal-header">
          <div>
            <h2>
              {isEditing
                ? "Edit Employee"
                : "Add Employee"}
            </h2>

            <p>
              Manage employee information and account details.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="employee-modal-body">

            <div className="employee-form-grid">
              <label>
                Full Name

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </label>

              <label>
                Email Address

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="employee@fixtech.com"
                  required
                />
              </label>

              <label>
                Phone Number

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+961"
                  required
                />
              </label>

              <label>
                Employee Role

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={isEditing}
                >
                  {employeeRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </label>

              <label className="employee-full-width">
                {isEditing
                  ? "New Password (Optional)"
                  : "Initial Password"}

                <div className="employee-password-input">
                  <input
                    type={
                      showPassword ? "text" : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    required={!isEditing}
                    minLength={8}
                  />

                  <button
                    type="button"
                    aria-label="Toggle password visibility"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}
                  </button>
                </div>

                <small className="employee-muted">
                  Password setup is a frontend preview only.
                </small>
              </label>
            </div>

            {isTechnician && (
              <div className="employee-technician-fields">
                <h3>Technician Information</h3>

                <div className="employee-form-grid">
                  <label>
                    Specialization

                    <select
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleChange}
                    >
                      <option value="Technician">
                        Technician
                      </option>

                      <option value="Senior Technician">
                        Senior Technician
                      </option>
                    </select>
                  </label>

                  <label>
                    Maximum Repair Capacity

                    <input
                      type="number"
                      name="capacity"
                      min="1"
                      step="1"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>
              </div>
            )}

            <label className="employee-active-field">
              <input
                type="checkbox"
                name="active"
                checked={formData.active}
                onChange={handleChange}
                disabled={employee?.id === "EMP-001"}
              />

              <div>
                <strong>Active Account</strong>

                <small>
                  Allow this employee to access the system
                  when authentication is implemented.
                </small>
              </div>
            </label>

            {error && (
              <p className="employee-form-error">
                {error}
              </p>
            )}

          </div>

          <div className="employee-modal-footer">
            <button
              type="button"
              className="employee-secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="employee-primary-button"
            >
              {isEditing
                ? "Save Changes"
                : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;