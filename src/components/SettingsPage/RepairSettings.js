import React from "react";

import { Wrench } from "lucide-react";

import {
  repairPriorities
} from "../../data/repairsData";

// Repair Settings component
function RepairSettings({ data, onChange }) {

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value, type } = e.target;

    onChange(
      name,
      type === "number" && value !== ""
        ? Number(value)
        : value
    );
  };

  return (
    <>
      <div className="settings-panel-heading">

        <div className="settings-heading-icon">
          <Wrench size={24} />
        </div>

        <div>
          <h2>Repair Settings</h2>

          <p>
            Configure default repair ticket and
            technician preferences.
          </p>
        </div>

      </div>

      <section className="settings-section">

        <h3>Repair Ticket Configuration</h3>

        <div className="settings-form-grid">

          <label>
            Repair Ticket Prefix

            <input
              name="ticketPrefix"
              value={data.ticketPrefix}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <small>
              Example: {data.ticketPrefix}-2026-000001
            </small>
          </label>

          <label>
            Default Repair Priority

            <select
              name="defaultPriority"
              value={data.defaultPriority}
              onChange={handleChange}
            >
              {repairPriorities.map((priority) => (
                <option
                  key={priority}
                  value={priority}
                >
                  {priority}
                </option>
              ))}
            </select>
          </label>

          <label className="settings-full-width">
            Default Technician Capacity

            <input
              type="number"
              name="defaultCapacity"
              value={data.defaultCapacity}
              onChange={handleChange}
              min="1"
              step="1"
              required
            />

            <small>
              Default maximum number of active
              repairs for newly added technicians.
            </small>
          </label>

        </div>

      </section>

      <section className="settings-section">

        <h3>AI Assistance</h3>

        <div className="settings-option-row">

          <div>
            <strong>Enable AI Repair Suggestions</strong>

            <p>
              Allow AI-assisted troubleshooting
              suggestions for repair tickets.
            </p>
          </div>

          <button
            type="button"
            className={`settings-switch ${
              data.aiSuggestions ? "active" : ""
            }`}
            role="switch"
            aria-label="AI repair suggestions"
            aria-checked={data.aiSuggestions}
            onClick={() =>
              onChange(
                "aiSuggestions",
                !data.aiSuggestions
              )
            }
          >
            <span />
          </button>

        </div>

      </section>
    </>
  );
}

export default RepairSettings;