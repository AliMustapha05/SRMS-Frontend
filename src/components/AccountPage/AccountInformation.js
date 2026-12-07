import React, { useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  BadgeCheck,
  ShieldCheck,
  Pencil,
  CircleCheck
} from "lucide-react";

import { employeePermissions } from "../../data/employeesData";

import "../../styles/AccountPage/AccountInformation.css";

// Account Information component
function AccountInformation({ employee, onSave }) {

  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: employee.name || "",
    phone: employee.phone || ""
  });

  const [message, setMessage] = useState("");

  const information = [
    { label: "Employee ID", value: employee.id, icon: BadgeCheck },
    { label: "Work Email", value: employee.email, icon: Mail },
    { label: "Phone", value: employee.phone, icon: Phone },
    { label: "Role", value: employee.role, icon: ShieldCheck },

    // Technician specialization
    ...(employee.specialization
      ? [
          {
            label: "Specialization",
            value: employee.specialization,
            icon: UserRound
          }
        ]
      : [])
  ];

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Reset the form back to the saved values
  const handleCancel = () => {
    setFormData({
      name: employee.name || "",
      phone: employee.phone || ""
    });

    setEditing(false);
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      return;
    }

    onSave(formData);

    setEditing(false);
    setMessage("Account information updated.");
  };

  return (
    <section className="account-card">

      <div className="account-card-header">

        <div>
          <h3>Account Information</h3>
          <p>Your employee profile details</p>
        </div>

        {!editing && (
          <button
            type="button"
            className="account-edit-button"
            onClick={() => {
              setEditing(true);
              setMessage("");
            }}
          >
            <Pencil size={15} />
            Edit
          </button>
        )}

      </div>

      <div className="account-profile">

        <div className="account-avatar">
          <UserRound size={34} />
        </div>

        <div>
          <h2>{employee.name}</h2>

          <span className={`account-role ${employee.role?.toLowerCase()}`}>
            {employee.role}
          </span>

          <small className={`account-status ${
            employee.status === "Online" ? "online" : ""
          }`}>
            {employee.status || "Offline"}
          </small>
        </div>

      </div>

      {editing ? (

        <form
          className="account-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="account-name">
            Full Name <span>*</span>
          </label>

          <input
            id="account-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="account-phone">
            Phone <span>*</span>
          </label>

          <input
            id="account-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <p className="account-form-hint">
            Email and role can only be changed by the
            administrator.
          </p>

          <div className="account-form-actions">

            <button
              type="button"
              className="account-cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="account-save-button"
            >
              Save Changes
            </button>

          </div>

        </form>

      ) : (

        <div className="account-information">

          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="account-information-row"
                key={item.label}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                <strong>{item.value || "—"}</strong>
              </div>
            );
          })}

        </div>

      )}

      {message && (
        <p className="account-success" role="status">
          <CircleCheck size={15} />
          {message}
        </p>
      )}

      <div className="account-permissions">

        <h4>
          <ShieldCheck size={15} />
          Role Permissions
        </h4>

        <p>{employeePermissions[employee.role]}</p>

      </div>

    </section>
  );
}

export default AccountInformation;
