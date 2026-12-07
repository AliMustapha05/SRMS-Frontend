import React, { useState } from "react";

import {
  ShieldCheck,
  Eye,
  EyeOff,
  Info,
  LockKeyhole
} from "lucide-react";

// Security Settings component
function SecuritySettings() {

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showPasswords, setShowPasswords] =
    useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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

  // Update form data when an input changes
  const handleChange = (e) => {
    setPasswords((previous) => ({
      ...previous,

      [e.target.name]: e.target.value
    }));

    setError("");
    setMessage("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setError("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setError(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (
      passwords.newPassword !==
      passwords.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (
      passwords.currentPassword ===
      passwords.newPassword
    ) {
      setError(
        "New password must be different from the current password."
      );
      return;
    }

    // Frontend validation only.
    // The backend must verify the current password.

    setMessage(
      "Validation successful. Password changes require backend integration."
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setShowPasswords(false);
  };

  return (
    <>
      <div className="settings-panel-heading">

        <div className="settings-heading-icon">
          <ShieldCheck size={24} />
        </div>

        <div>
          <h2>Account & Security</h2>

          <p>
            Manage your administrator account security.
          </p>
        </div>

      </div>

      <form onSubmit={handleSubmit}>

        <section className="settings-section">

          <h3>
            <LockKeyhole size={18} />
            Change Password
          </h3>

          <div className="settings-form-grid">

            {fields.map((field) => (
              <label
                className="settings-full-width"
                key={field.name}
              >
                {field.label}

                <div className="settings-password-input">

                  <input
                    type={
                      showPasswords
                        ? "text"
                        : "password"
                    }
                    name={field.name}
                    value={passwords[field.name]}
                    onChange={handleChange}
                    autoComplete={field.autoComplete}
                    required
                  />

                  <button
                    type="button"
                    aria-label={
                      showPasswords
                        ? "Hide passwords"
                        : "Show passwords"
                    }
                    onClick={() =>
                      setShowPasswords(!showPasswords)
                    }
                  >
                    {showPasswords
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}
                  </button>

                </div>

              </label>
            ))}

          </div>

          {error && (
            <div
              className="settings-error-message"
              role="alert"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              className="settings-success-message"
              role="status"
            >
              {message}
            </div>
          )}

        </section>

        <div className="settings-info-box">

          <Info size={20} />

          <div>
            <strong>Password Security</strong>

            <p>
              Password verification and secure
              password hashing will be handled by
              the backend. Passwords are not stored
              during the frontend preview.
            </p>
          </div>

        </div>

        <div className="settings-panel-footer">

          <button
            type="submit"
            className="settings-primary-button"
          >
            <LockKeyhole size={17} />
            Change Password
          </button>

        </div>

      </form>
    </>
  );
}

export default SecuritySettings;