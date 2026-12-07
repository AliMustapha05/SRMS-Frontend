import React, { useState } from "react";
import { MoreVertical, Pencil, Eye } from "lucide-react";

import DeviceIcon from "../DevicesPage/DeviceIcon";

import { getRepairClass } from "../../data/repairsData";
import { formatCustomerDate } from "../../data/customersData";

import "../../styles/RepairsPage/RepairTable.css";

// Repair Table component
function RepairTable({
  repairs,
  startIndex,
  selectedId,
  onView,
  onEdit,
  onFullDetails,
  canEdit = false,
  showCustomer = true,
  showTechnician = true,
  emptyMessage = "No repair tickets found."
}) {
  const [openMenu, setOpenMenu] = useState(null);

  // Columns adapt to the employee's role
  const columnCount =
    7 + (showCustomer ? 1 : 0) + (showTechnician ? 1 : 0);

  return (
    <div className="repair-table-wrapper">

      <table className="repair-table">

        <thead>
          <tr>
            <th>#</th>
            <th>Repair Number</th>
            <th>Device</th>
            {showCustomer && <th>Customer</th>}
            {showTechnician && <th>Technician</th>}
            <th>Status</th>
            <th>Priority</th>
            <th>Received Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {repairs.map((repair, index) => (
            <tr
              key={repair.id}
              className={
                selectedId === repair.id ? "selected" : ""
              }
            >

              <td>{startIndex + index + 1}</td>

              <td className="repair-number-cell">
                {repair.id}
              </td>

              <td>
                <div className="repair-device-cell">

                  <div className="repair-device-icon">
                    <DeviceIcon
                      type={repair.device?.type}
                      size={23}
                    />
                  </div>

                  <div>
                    <strong>
                      {repair.device?.type || "Unknown"}
                    </strong>

                    <small>
                      {repair.device?.model || "—"}
                    </small>
                  </div>

                </div>
              </td>

              {showCustomer && (
                <td>
                  {repair.customer?.name || "Unknown"}
                </td>
              )}

              {showTechnician && (
                <td>
                  {repair.technician?.name || "Unassigned"}
                </td>
              )}

              <td>
                <span className={`repair-status ${
                  getRepairClass(repair.status)
                }`}>
                  {repair.status}
                </span>
              </td>

              <td>
                <span className={`repair-priority ${
                  getRepairClass(repair.priority)
                }`}>
                  {repair.priority}
                </span>
              </td>

              <td>
                {formatCustomerDate(repair.receivedAt)}
              </td>

              <td>

                <div className="repair-table-actions">

                  <button
                    type="button"
                    className="repair-view-button"
                    onClick={() => onView(repair)}
                  >
                    View
                  </button>

                  <button
                    type="button"
                    className="repair-more-button"
                    aria-label={`Actions for ${repair.id}`}
                    aria-expanded={openMenu === repair.id}
                    onClick={() =>
                      setOpenMenu(
                        openMenu === repair.id
                          ? null
                          : repair.id
                      )
                    }
                  >
                    <MoreVertical size={17} />
                  </button>

                </div>

                {openMenu === repair.id && (
                  <div className="repair-action-menu">

                    {/* Full Details - View permission */}

                    <button
                      type="button"
                      onClick={() => {
                        onFullDetails(repair);
                        setOpenMenu(null);
                      }}
                    >
                      <Eye size={14} />
                      Full Details
                    </button>

                    {/* Edit Repair - Cashier only */}

                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => {
                          onEdit(repair);
                          setOpenMenu(null);
                        }}
                      >
                        <Pencil size={14} />
                        Edit Repair
                      </button>
                    )}

                  </div>
                )}

              </td>

            </tr>
          ))}

          {repairs.length === 0 && (
            <tr>
              <td
                colSpan={columnCount}
                className="repair-empty-table"
              >
                {emptyMessage}
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default RepairTable;