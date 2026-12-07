import React from "react";

import { Link } from "react-router-dom";
import { ChevronRight, Wrench } from "lucide-react";

import DeviceIcon from "../DevicesPage/DeviceIcon";

import {
  getRepairClass
} from "../../data/repairsData";

import {
  formatCustomerDate
} from "../../data/customersData";

import "../../styles/TechnicianDashboard/AssignedRepairs.css";

// Assigned Repairs component
function AssignedRepairs({
  repairs = [],
  limit = 5
}) {
  return (
    <section className="technician-panel">

      <div className="technician-panel-header">

        <div>
          <h3>Assigned Repairs</h3>
          <p>Active repair tickets sorted by priority</p>
        </div>

        <Link
          to="/technician/repairs"
          className="technician-view-all"
        >
          View All
          <ChevronRight size={16} />
        </Link>

      </div>

      <div className="technician-repair-table-wrapper">

        <table className="technician-repair-table">

          <thead>
            <tr>
              <th>Repair ID</th>
              <th>Device</th>
              <th>Reported Problem</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Received</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {repairs.slice(0, limit).map((repair) => (
              <tr key={repair.id}>

                <td className="technician-repair-id">
                  {repair.id}
                </td>

                <td>

                  <div className="technician-repair-device">

                    <div className="technician-repair-device-icon">
                      <DeviceIcon
                        type={repair.device?.type}
                        size={21}
                      />
                    </div>

                    <div>

                      <strong>
                        {repair.device?.brand || "Unknown"}
                      </strong>

                      <small>
                        {repair.device?.model || "—"}
                      </small>

                    </div>

                  </div>

                </td>

                <td className="technician-repair-problem">
                  {repair.problem}
                </td>

                <td>

                  <span
                    className={`technician-repair-status ${
                      getRepairClass(repair.status)
                    }`}
                  >
                    {repair.status}
                  </span>

                </td>

                <td>

                  <span
                    className={`technician-repair-priority ${
                      getRepairClass(repair.priority)
                    }`}
                  >
                    {repair.priority}
                  </span>

                </td>

                <td>
                  {formatCustomerDate(repair.receivedAt)}
                </td>

                <td>

                  <Link
                    to="/technician/repairs"
                    state={{ repairId: repair.id }}
                    className="technician-repair-action"
                  >
                    <Wrench size={14} />
                    Work on it
                  </Link>

                </td>

              </tr>
            ))}

            {repairs.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="technician-empty-state"
                >
                  No active repairs assigned to you.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default AssignedRepairs;
