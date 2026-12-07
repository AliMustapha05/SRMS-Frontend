import React, { useState } from "react";
import { MoreVertical, Eye, Pencil } from "lucide-react";

import DeviceIcon from "./DeviceIcon";

import {
  getDeviceStatus,
  getDeviceStatusClass
} from "../../data/devicesData";

import { formatCustomerDate } from "../../data/customersData";

import "../../styles/DevicesPage/DeviceTable.css";

// Device Table component
function DeviceTable({
  devices,
  customers,
  selectedId,
  onView,
  onEdit,
  canEdit = false
}) {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="device-table-wrapper">

      <table className="device-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Device</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Serial Number / IMEI</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {devices.map((device) => {
            const customer = customers.find(
              (c) => c.id === device.customerId
            );

            const status = getDeviceStatus(device);

            return (
              <tr
                key={device.id}
                className={
                  selectedId === device.id ? "selected" : ""
                }
              >

                <td className="device-id-cell">
                  {device.id}
                </td>

                <td>
                  <div className="device-type-cell">
                    <div className="device-table-icon">
                      <DeviceIcon type={device.type} />
                    </div>

                    <span>{device.type}</span>
                  </div>
                </td>

                <td>{device.brand}</td>

                <td>{device.model}</td>

                <td>
                  {device.serialNumber || device.imei || "—"}
                </td>

                <td>{customer?.name || "Unknown"}</td>

                <td>
                  <span className={`device-status ${
                    getDeviceStatusClass(status)
                  }`}>
                    {status}
                  </span>
                </td>

                <td>
                  {formatCustomerDate(device.createdAt)}
                </td>

                <td>
                  <div className="device-action-container">

                    <button
                      type="button"
                      className="device-action-button"
                      aria-label={`Actions for ${device.id}`}
                      aria-expanded={openMenu === device.id}
                      onClick={() =>
                        setOpenMenu(
                          openMenu === device.id
                            ? null
                            : device.id
                        )
                      }
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenu === device.id && (
                      <div className="device-action-menu">

                        {/* View Device - Admin and Cashier */}

                        <button
                          type="button"
                          onClick={() => {
                            onView(device);
                            setOpenMenu(null);
                          }}
                        >
                          <Eye size={15} />
                          View Details
                        </button>

                        {/* Edit Device - Cashier only */}

                        {canEdit && (
                          <button
                            type="button"
                            onClick={() => {
                              onEdit(device);
                              setOpenMenu(null);
                            }}
                          >
                            <Pencil size={15} />
                            Edit Device
                          </button>
                        )}

                      </div>
                    )}

                  </div>
                </td>

              </tr>
            );
          })}

          {devices.length === 0 && (
            <tr>
              <td colSpan={9} className="device-empty-table">
                No devices found.
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>
  );
}

export default DeviceTable;