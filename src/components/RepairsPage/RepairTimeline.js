import React from "react";
import { Check, CircleX } from "lucide-react";

import { formatCustomerDate } from "../../data/customersData";

import "../../styles/RepairsPage/RepairTimeline.css";

// Repair Timeline component
function RepairTimeline({ repair }) {

  const steps = [
    "Received",
    "In Progress",
    "Ready for Pickup",
    "Completed"
  ];

  const statusPositions = {
    Received: 0,
    "Pending Inspection": 0,
    "In Progress": 1,
    "Waiting for Parts": 1,
    "Ready for Pickup": 2,
    Completed: 3
  };

  if (repair.status === "Cancelled") {
    return (
      <div className="repair-timeline-cancelled">
        <CircleX size={20} />
        This repair ticket has been cancelled.
      </div>
    );
  }

  const currentIndex = statusPositions[repair.status] ?? 0;

  return (
    <div className="repair-timeline">

      {steps.map((step, index) => {

        const completed = index < currentIndex;
        const current = index === currentIndex;

        const update = repair.updates.find(
          (item) => item.status === step
        );

        return (
          <div
            key={step}
            className={`repair-timeline-step ${
              completed ? "completed" : ""
            } ${current ? "current" : ""}`}
          >

            <div className="repair-timeline-circle">
              {(completed || current) && <Check size={11} />}
            </div>

            <strong>{step}</strong>

            {update && (
              <small>
                {formatCustomerDate(update.date)}
              </small>
            )}

          </div>
        );
      })}

    </div>
  );
}

export default RepairTimeline;