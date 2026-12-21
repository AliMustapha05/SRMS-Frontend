
import React, { useState } from "react";
import {
  Search,
  ClipboardList,
  Info,
  ArrowRight,
} from "lucide-react";

import { getRepairStatus } from "../../services/landingPageService";
import { getErrorMessage } from "../../services/api";

import "../../styles/LandingPage/RepairTracking.css";

// Format a tracking date
const formatTrackingDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

// Repair Tracking component
function RepairTracking() {
  const [ticketId, setTicketId] = useState("");
  const [message, setMessage] = useState("");
  const [repair, setRepair] = useState(null);
  const [loading, setLoading] = useState(false);

  // Validate and submit the form
  async function handleSubmit(event) {
    event.preventDefault();

    setRepair(null);

    if (!ticketId.trim()) {
      setMessage("Please enter your repair ticket ID.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const data = await getRepairStatus(ticketId);

      setRepair(data);
    } catch (err) {
      setMessage(
        getErrorMessage(err, "Unable to check the repair status.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="tracking-section" id="tracking">
      <div className="container">
        <div className="tracking-card">
          <div className="tracking-content">
            <span className="tracking-label">
              <ClipboardList size={14} />
              REPAIR STATUS
            </span>

            <h2>Track Your Repair</h2>

            <p>
              Enter your repair ticket ID to check the
              latest status of your device.
            </p>
          </div>

          <div className="tracking-form-container">
            <form
              className="tracking-form"
              onSubmit={handleSubmit}
            >
              <div className="tracking-input-wrapper">
                <Search size={18} />

                <input
                  type="text"
                  className="tracking-input"
                  placeholder="Enter your Ticket ID"
                  value={ticketId}
                  onChange={(event) => {
                    setTicketId(event.target.value);
                    setMessage("");
                    setRepair(null);
                  }}
                  aria-label="Repair ticket ID"
                />
              </div>

              <button
                type="submit"
                className="tracking-button"
                disabled={loading}
              >
                {loading ? "Checking..." : "Track Repair"}
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="tracking-info">
              <Info size={14} />
              Your ticket ID is provided when you
              register your device at our shop.
            </p>

            {message && (
              <p className="tracking-message" role="status">
                {message}
              </p>
            )}

            {repair && (
              <div className="tracking-message" role="status">
                <strong>{repair.id}</strong> · {repair.deviceName}
                <br />
                Status: <strong>{repair.status}</strong>
                <br />
                Received: {formatTrackingDate(repair.receivedAt)}
                <br />
                Last updated: {formatTrackingDate(repair.updatedAt)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RepairTracking;
