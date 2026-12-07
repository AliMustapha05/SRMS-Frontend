import React from "react";

import {
  Bell,
  Info
} from "lucide-react";

import {
  notificationOptions
} from "../../data/settingsData";

// Notification Settings component
function NotificationSettings({
  data,
  onChange
}) {
  return (
    <>
      <div className="settings-panel-heading">

        <div className="settings-heading-icon">
          <Bell size={24} />
        </div>

        <div>
          <h2>Notification Settings</h2>

          <p>
            Manage system alerts and customer
            communication preferences.
          </p>
        </div>

      </div>

      <section className="settings-section">

        <h3>Notification Preferences</h3>

        {notificationOptions.map((option) => (
          <div
            className="settings-option-row"
            key={option.id}
          >
            <div>
              <strong>{option.label}</strong>

              <p>{option.description}</p>
            </div>

            <button
              type="button"
              className={`settings-switch ${
                data[option.id] ? "active" : ""
              }`}
              role="switch"
              aria-label={option.label}
              aria-checked={data[option.id]}
              onClick={() =>
                onChange(
                  option.id,
                  !data[option.id]
                )
              }
            >
              <span />
            </button>

          </div>
        ))}

      </section>

      <div className="settings-info-box">

        <Info size={20} />

        <div>
          <strong>Communication Services</strong>

          <p>
            WhatsApp and email notifications will
            require backend integration before
            messages can be sent.
          </p>
        </div>

      </div>
    </>
  );
}

export default NotificationSettings;