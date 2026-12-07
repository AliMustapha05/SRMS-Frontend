import React from "react";

import {
  X,
  Laptop,
  UserRound,
  Wrench,
  CalendarDays,
  ArrowRight
} from "lucide-react";

import DeviceIcon from "../DevicesPage/DeviceIcon";
import RepairTimeline from "./RepairTimeline";
import RepairAISuggestion from "./RepairAISuggestion";
import RepairUpdates from "./RepairUpdates";

import { getRepairClass } from "../../data/repairsData";
import { formatCustomerDate } from "../../data/customersData";

import "../../styles/RepairsPage/RepairDetails.css";

// Repair Details component
function RepairDetails({
  repair,
  onClose,
  onFullDetails,
  showCustomer = true,
  showAISuggestions = true,
  title = "Repair Details"
}) {

  if (!repair) return null;

  const information = [
    {
      label: "Device",
      value: `${repair.device?.brand || ""} ${
        repair.device?.model || "Unknown"
      }`,
      icon: Laptop
    },

    // Customer information is hidden from technicians
    ...(showCustomer
      ? [
          {
            label: "Customer",
            value: repair.customer?.name || "Unknown",
            icon: UserRound
          }
        ]
      : []),

    {
      label: "Technician",
      value: repair.technician?.name || "Unassigned",
      icon: Wrench
    },
    {
      label: "Received Date",
      value: formatCustomerDate(repair.receivedAt, true),
      icon: CalendarDays
    }
  ];

  return (
    <aside className="repair-details-panel">

      <div className="repair-details-header">
        <h3>{title}</h3>

        <button
          onClick={onClose}
          aria-label="Close repair details"
        >
          <X size={18} />
        </button>
      </div>

      <div className="repair-details-profile">

        <div className="repair-details-device-icon">
          <DeviceIcon
            type={repair.device?.type}
            size={42}
          />
        </div>

        <div className="repair-details-profile-info">

          <h3>{repair.id}</h3>

          <span className={`repair-status ${
            getRepairClass(repair.status)
          }`}>
            {repair.status}
          </span>

          <div className="repair-details-priority">

            <small>Priority:</small>

            <span className={`repair-priority ${
              getRepairClass(repair.priority)
            }`}>
              {repair.priority}
            </span>

          </div>

        </div>

      </div>

      <div className="repair-information">

        {information.map((item) => {

          const Icon = item.icon;

          return (
            <div
              className="repair-information-row"
              key={item.label}
            >

              <Icon size={15} />

              <span>{item.label}</span>

              <strong>{item.value}</strong>

            </div>
          );
        })}

      </div>

      <section className="repair-details-section">

        <h4>Reported Problem</h4>

        <p className="repair-details-text">
          {repair.problem || "No problem description."}
        </p>

        {repair.diagnosis && (
          <>
            <h4>Diagnosis</h4>

            <p className="repair-details-text">
              {repair.diagnosis}
            </p>
          </>
        )}

      </section>

      <section className="repair-details-section">

        <h4>Current Status</h4>

        <RepairTimeline repair={repair} />

      </section>

      {showAISuggestions && (
        <section className="repair-details-section">

          <RepairAISuggestion
            suggestions={repair.aiSuggestions}
          />

        </section>
      )}

      <section className="repair-details-section">

        <RepairUpdates updates={repair.updates} />

      </section>

      <button
        className="repair-full-details-button"
        onClick={() => onFullDetails(repair)}
      >
        View Full Details
        <ArrowRight size={16} />
      </button>

    </aside>
  );
}

export default RepairDetails;