import React, { useState } from "react";

import {
  KeyRound,
  Eye,
  EyeOff,
  CircleCheck
} from "lucide-react";

import "../../styles/AccountPage/ChangePassword.css";

const initialForm = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: ""
};

const fields = [
  {
    name: "currentPassword",
    label: "Current Password",
    autoComplete: "current-password"
  },
  {
    name: "newPassword",
    label: "New Password",
    autoComplete: "new-password"
  },
  {
    name: "confirmPassword",
    label: "Confirm New Password",
    autoComplete: "new-password"
  }
];

// Change Password component
function ChangePassword({ onChangePassword }) {

  const [formData, setFormData] = useState(initialForm);
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setMessage("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      currentPassword,
      newPassword,
      confirmPassword
    } = formData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }

    if (newPassword === currentPassword) {
      setError("New password must be different from the current password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    const result = onChangePassword(
      currentPassword,
      newPassword
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    setFormData(initialForm);
    setMessage(result.message);
  };

  return (
    <section className="account-card">

      <div className="account-card-header">

        <div>
          <h3>Change Password</h3>
          <p>Update the password you use to sign in</p>
        </div>

        <div className="change-password-icon">
          <KeyRound size={20} />
        </div>

      </div>

      <form
        className="change-password-form"
        onSubmit={handleSubmit}
      >

        {fields.map((field) => (
          <div
            className="change-password-group"
            key={field.name}
          >

            <label htmlFor={`account-${field.name}`}>
              {field.label} <span>*</span>
            </label>

            <input
              id={`account-${field.name}`}
              type={showPasswords ? "text" : "password"}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              autoComplete={field.autoComplete}
              required
            />

          </div>
        ))}

        <button
          type="button"
          className="change-password-toggle"
          onClick={() => setShowPasswords(!showPasswords)}
        >
          {showPasswords
            ? <EyeOff size={15} />
            : <Eye size={15} />}

          {showPasswords ? "Hide passwords" : "Show passwords"}
        </button>

        <ul className="change-password-rules">
          <li>At least 8 characters</li>
          <li>Different from your current password</li>
        </ul>

        {error && (
          <p className="change-password-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="account-success" role="status">
            <CircleCheck size={15} />
            {message}
          </p>
        )}

        <button
          type="submit"
          className="account-save-button"
        >
          Change Password
        </button>

        <p className="account-form-hint">
          Demo mode: the new password lasts until the page
          is refreshed. Password security will be added with
          the backend.
        </p>

      </form>

    </section>
  );
}

export default ChangePassword;
