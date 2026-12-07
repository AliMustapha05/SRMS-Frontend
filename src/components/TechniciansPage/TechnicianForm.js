import React, { useState } from "react";

import {
  X,
  Eye,
  EyeOff,
  Info
} from "lucide-react";

import {
  technicianRoles
} from "../../data/techniciansData";

import "../../styles/TechniciansPage/TechnicianForm.css";

// Technician Form component
function TechnicianForm({ technician, onClose }) {
  const isEditing = Boolean(technician);

  const [formData, setFormData] = useState({
    name: technician?.name || "",
    email: technician?.email || "",
    phone: technician?.phone || "",
    role: technician?.role || "Technician",
    capacity: technician?.capacity || 6,
    active: technician?.active ?? true
  });

  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? Number(value)
          : value
    }));
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Frontend preview only. Technician accounts will be saved after connecting the backend."
    );
  };

  return (
    <div className="technician-modal-overlay">

      <div
        className="technician-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="technician-form-title"
      >

        <div className="technician-form-header">

          <div>

            <h2 id="technician-form-title">
              {isEditing
                ? "Edit Technician"
                : "Add Technician"}
            </h2>

            <p>
              Manage technician information and account details.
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

          <div className="technician-form-grid">

            <div className="technician-form-field full-width">

              <label htmlFor="technician-name">
                Full Name *
              </label>

              <input
                id="technician-name"
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="technician-form-field">

              <label htmlFor="technician-email">
                Email Address *
              </label>

              <input
                id="technician-email"
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="technician-form-field">

              <label htmlFor="technician-phone">
                Phone Number *
              </label>

              <input
                id="technician-phone"
                type="tel"
                name="phone"
                placeholder="+961"
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>

            <div className="technician-form-field">

              <label htmlFor="technician-role">
                Role
              </label>

              <select
                id="technician-role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >

                {technicianRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}

              </select>

            </div>

            <div className="technician-form-field">

              <label htmlFor="technician-capacity">
                Maximum Workload
              </label>

              <input
                id="technician-capacity"
                type="number"
                name="capacity"
                min="1"
                max="30"
                value={formData.capacity}
                onChange={handleChange}
                required
              />

            </div>

            {!isEditing && (
              <div className="technician-form-field full-width">

                <label htmlFor="technician-password">
                  Initial Password *
                </label>

                <div className="technician-password-field">

                  <input
                    id="technician-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter initial password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}
                  </button>

                </div>

              </div>
            )}

            <label className="technician-form-checkbox full-width">

              <input
                type="checkbox"
                name="active"
                checked={formData.active}
                onChange={handleChange}
              />

              Active Account

            </label>

          </div>

          {message && (
            <div
              className="technician-form-message"
              role="status"
            >
              <Info size={18} />
              {message}
            </div>
          )}

          <div className="technician-form-footer">

            <button
              type="button"
              className="technician-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="technician-save-button"
            >
              {isEditing
                ? "Save Changes"
                : "Add Technician"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default TechnicianForm;