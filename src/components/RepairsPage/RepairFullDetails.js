import React from "react";
import { X, Pencil } from "lucide-react";

import RepairTimeline from "./RepairTimeline";
import RepairAISuggestion from "./RepairAISuggestion";
import RepairUpdates from "./RepairUpdates";

import { formatCustomerDate } from "../../data/customersData";
import { getRepairClass } from "../../data/repairsData";

import {
  getRepairParts,
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/RepairsPage/RepairFullDetails.css";

// Repair Full Details component
function RepairFullDetails({
  repair,
  onClose,
  onEdit,
  canEdit = false,
  showCustomer = true,
  showAISuggestions = true,
  parts
}) {

  if (!repair) return null;

  // Customer information is hidden from technicians
  const customerInformation = showCustomer
    ? [
        ["Customer", repair.customer?.name],
        ["Phone", repair.customer?.phone],
        ["Email", repair.customer?.email]
      ]
    : [];

  const partsUsed = getRepairParts(
    repair.partsUsed,
    parts
  );

  const information = [
    ...customerInformation,
    ["Device ID", repair.device?.id],
    ["Device Type", repair.device?.type],
    ["Brand", repair.device?.brand],
    ["Model", repair.device?.model],
    ["Serial Number", repair.device?.serialNumber],
    ["IMEI", repair.device?.imei],
    ["Technician", repair.technician?.name || "Unassigned"],
    ["Received At", formatCustomerDate(repair.receivedAt, true)],
    ["Last Updated", formatCustomerDate(repair.updatedAt, true)]
  ];

  return (
    <div
      className="repair-modal-overlay"
      onClick={onClose}
    >

      <div
        className="repair-full-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="repair-full-title"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="repair-full-header">

          <div>

            <h2 id="repair-full-title">
              {repair.id}
            </h2>

            <p>Complete repair ticket information</p>

          </div>

          <button
            type="button"
            className="repair-form-close"
            onClick={onClose}
            aria-label="Close repair information"
          >
            <X size={22} />
          </button>

        </div>

        <div className="repair-full-body">

          <div className="repair-full-badges">

            <span className={`repair-status ${
              getRepairClass(repair.status)
            }`}>
              {repair.status}
            </span>

            <span className={`repair-priority ${
              getRepairClass(repair.priority)
            }`}>
              {repair.priority} Priority
            </span>

          </div>

          <section className="repair-full-section">

            <h3>Repair Information</h3>

            <div className="repair-full-information">

              {information.map(([label, value]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{value || "—"}</strong>
                </div>
              ))}

            </div>

          </section>

          <section className="repair-full-section">

            <h3>Problem Description</h3>

            <p>{repair.problem}</p>

          </section>

          <section className="repair-full-section">

            <h3>Diagnosis & Repair Notes</h3>

            <p>
              <strong>Diagnosis: </strong>
              {repair.diagnosis || "Not diagnosed yet."}
            </p>

            {repair.repairNotes && (
              <p>
                <strong>Notes: </strong>
                {repair.repairNotes}
              </p>
            )}

          </section>

          <section className="repair-full-section">

            <h3>Parts Used</h3>

            {partsUsed.length > 0 ? (
              <ul className="repair-full-parts">
                {partsUsed.map((part) => (
                  <li key={part.partId}>
                    <span>
                      {part.name} × {part.quantity}
                    </span>

                    <strong>
                      {formatInventoryPrice(part.total)}
                    </strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No parts recorded for this repair.</p>
            )}

          </section>

          <section className="repair-full-section">

            <h3>Repair Progress</h3>

            <RepairTimeline repair={repair} />

          </section>

          {showAISuggestions && (
            <RepairAISuggestion
              suggestions={repair.aiSuggestions}
            />
          )}

          <section className="repair-full-section">

            <RepairUpdates updates={repair.updates} />

          </section>

        </div>

        <div className="repair-form-footer">

          <button
            type="button"
            className="repair-cancel-button"
            onClick={onClose}
          >
            Close
          </button>

          {/* Edit Repair - Cashier only */}

          {canEdit && (
            <button
              type="button"
              className="repair-save-button"
              onClick={() => onEdit(repair)}
            >
              <Pencil size={15} />
              Edit Repair
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default RepairFullDetails;