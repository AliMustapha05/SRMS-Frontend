import React from "react";

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import DeviceIcon from "../DevicesPage/DeviceIcon";

import {
  getRepairClass
} from "../../data/repairsData";

import {
  formatCustomerDate
} from "../../data/customersData";

import "../../styles/CashierDashboard/RecentRepairTickets.css";

// Recent Repair Tickets component
function RecentRepairTickets({ repairs = [] }) {
  return (
    <section className="cashier-panel">

      <div className="cashier-panel-header">

        <div>
          <h3>Recent Repair Tickets</h3>
          <p>Latest repair requests</p>
        </div>

        <Link
          to="/cashier/repairs"
          className="cashier-view-all"
        >
          View All
          <ChevronRight size={16} />
        </Link>

      </div>

      <div className="cashier-repair-table-wrapper">

        <table className="cashier-repair-table">

          <thead>
            <tr>
              <th>Repair ID</th>
              <th>Device</th>
              <th>Customer</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Received</th>
            </tr>
          </thead>

          <tbody>

            {repairs.map((repair) => (
              <tr key={repair.id}>

                <td className="cashier-repair-id">
                  {repair.id}
                </td>

                <td>

                  <div className="cashier-repair-device">

                    <div className="cashier-repair-device-icon">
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

                <td>
                  {repair.customer?.name || "Unknown"}
                </td>

                <td>
                  {repair.technician?.name || "Unassigned"}
                </td>

                <td>

                  <span
                    className={`cashier-repair-status ${
                      getRepairClass(repair.status)
                    }`}
                  >
                    {repair.status}
                  </span>

                </td>

                <td>
                  {formatCustomerDate(repair.receivedAt)}
                </td>

              </tr>
            ))}

            {repairs.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="cashier-empty-state"
                >
                  No repair tickets found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default RecentRepairTickets;