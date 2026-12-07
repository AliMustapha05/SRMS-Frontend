import React from "react";

import { getRepairClass } from "../../data/repairsData";

import "../../styles/TechnicianDashboard/TechnicianWorkload.css";

const levelLabels = {
  low: "Available",
  medium: "Busy",
  high: "Near Capacity"
};

// Technician Workload component
function TechnicianWorkload({ workload }) {

  if (!workload) return null;

  return (
    <section className="technician-panel">

      <div className="technician-panel-header">

        <div>
          <h3>My Workload</h3>
          <p>Active repairs compared to your capacity</p>
        </div>

        <span
          className={`technician-workload-level ${workload.level}`}
        >
          {levelLabels[workload.level]}
        </span>

      </div>

      <div className="technician-workload-summary">

        <div>
          <strong>
            {workload.active}/{workload.capacity}
          </strong>

          <small>Active repairs</small>
        </div>

        <small>{workload.percentage}% used</small>

      </div>

      <div className="technician-workload-track">
        <div
          className={`technician-workload-fill ${workload.level}`}
          style={{ width: `${workload.percentage}%` }}
        />
      </div>

      <p className="technician-workload-caption">
        {workload.available} more repair
        {workload.available === 1 ? "" : "s"} can be
        assigned to you.
      </p>

      <div className="technician-workload-group">

        <h4>By Status</h4>

        {workload.statusBreakdown.map((item) => (
          <div
            className="technician-workload-row"
            key={item.status}
          >
            <span>
              <i
                className={`technician-workload-dot ${
                  getRepairClass(item.status)
                }`}
              />
              {item.status}
            </span>

            <strong>{item.count}</strong>
          </div>
        ))}

      </div>

      <div className="technician-workload-group">

        <h4>By Priority</h4>

        {workload.priorityBreakdown.map((item) => (
          <div
            className="technician-workload-row"
            key={item.priority}
          >
            <span>
              <i
                className={`technician-workload-dot ${
                  getRepairClass(item.priority)
                }`}
              />
              {item.priority}
            </span>

            <strong>{item.count}</strong>
          </div>
        ))}

      </div>

    </section>
  );
}

export default TechnicianWorkload;
