import React, { useState } from "react";

import { RefreshCw, CircleCheck } from "lucide-react";

import {
  technicianStatuses,
  getRepairClass
} from "../../data/repairsData";

import "../../styles/TechnicianRepairs/UpdateRepairStatus.css";

// Update Repair Status component
function UpdateRepairStatus({
  repair,
  onUpdateStatus,
  canUpdate = false
}) {

  const [status, setStatus] = useState(repair.status);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  // Completed and cancelled repairs are closed by the cashier
  const isClosed = ["Completed", "Cancelled"].includes(
    repair.status
  );

  const canSubmit =
    canUpdate &&
    !isClosed &&
    status !== repair.status &&
    technicianStatuses.includes(status);

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    onUpdateStatus(status, note.trim());

    setNote("");
    setMessage(`Status updated to ${status}.`);
  };

  return (
    <section className="repair-work-card">

      <div className="repair-work-card-header">

        <div className="repair-work-card-icon blue">
          <RefreshCw size={19} />
        </div>

        <div>
          <h3>Update Status</h3>
          <p>Keep the repair progress up to date</p>
        </div>

      </div>

      <div className="update-status-current">

        <span>Current Status</span>

        <span
          className={`repair-status ${getRepairClass(
            repair.status
          )}`}
        >
          {repair.status}
        </span>

      </div>

      <form
        className="update-status-form"
        onSubmit={handleSubmit}
      >

        <label htmlFor="repair-new-status">
          New Status
        </label>

        <select
          id="repair-new-status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setMessage("");
          }}
          disabled={!canUpdate || isClosed}
        >

          {!technicianStatuses.includes(repair.status) && (
            <option value={repair.status} disabled>
              {repair.status}
            </option>
          )}

          {technicianStatuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        <label htmlFor="repair-status-note">
          Update Note <small>(optional)</small>
        </label>

        <textarea
          id="repair-status-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Ordered replacement screen from supplier."
          disabled={!canUpdate || isClosed}
        />

        {isClosed && (
          <p className="repair-work-notice">
            This repair is closed and can no longer be
            updated.
          </p>
        )}

        {message && (
          <p className="repair-work-success" role="status">
            <CircleCheck size={15} />
            {message}
          </p>
        )}

        <button
          type="submit"
          className="repair-work-button"
          disabled={!canSubmit}
        >
          Update Status
        </button>

      </form>

    </section>
  );
}

export default UpdateRepairStatus;
