import React from "react";
import { Clock } from "lucide-react";

import { formatCustomerDate } from "../../data/customersData";

import "../../styles/RepairsPage/RepairUpdates.css";

// Repair Updates component
function RepairUpdates({ updates = [] }) {

  const sortedUpdates = [...updates].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="repair-updates">

      <h4>
        <Clock size={14} />
        Recent Updates
      </h4>

      <div className="repair-updates-list">

        {sortedUpdates.map((update) => (
          <div
            className="repair-update-item"
            key={update.id}
          >

            <div className="repair-update-dot" />

            <div className="repair-update-content">

              <strong>{update.title}</strong>

              <p>
                {formatCustomerDate(update.date, true)}
              </p>

              <small>By {update.by}</small>

            </div>

          </div>
        ))}

        {updates.length === 0 && (
          <p>No recent updates.</p>
        )}

      </div>

    </div>
  );
}

export default RepairUpdates;