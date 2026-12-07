import React, { useState, useEffect } from "react";

import {
  X,
  UserRound,
  Phone,
  Clock,
  History,
  Pencil
} from "lucide-react";

import DeviceIcon from "./DeviceIcon";

import {
  getDeviceStatus,
  getDeviceStatusClass,
  getDeviceLastUpdated
} from "../../data/devicesData";

import { formatCustomerDate } from "../../data/customersData";

import { getRepairsByDevice } from "../../data/repairsData";

import "../../styles/DevicesPage/DeviceDetails.css";

// Device Details component
function DeviceDetails({
  device,
  customers = [],
  onClose,
  onEdit,
  canEdit = false
}) {

  const [showHistory, setShowHistory] = useState(false);

  const deviceId = device?.id;

  useEffect(() => {
    setShowHistory(false);
  }, [deviceId]);

  if (!device) return null;

  // Retrieve the device owner
  const customer = customers.find(
    (c) => c.id === device.customerId
  );

  // Retrieve the current device status
  const status = getDeviceStatus(device);

  // Retrieve all associated repair tickets
  const deviceRepairs = getRepairsByDevice(device.id);

  // Retrieve the latest update date
  const lastUpdated = getDeviceLastUpdated(device);

  const information = [
    {
      label: "Brand",
      value: device.brand
    },
    {
      label: "Model",
      value: device.model
    },
    {
      label: "Serial Number",
      value: device.serialNumber
    },
    {
      label: "IMEI",
      value: device.imei
    },
    {
      label: "Color",
      value: device.color
    }
  ];

  const displayedRepairs = showHistory
    ? deviceRepairs
    : deviceRepairs.slice(0, 2);

  return (
    <aside className="device-details-panel">

      <div className="device-details-header">

        <h3>Device Details</h3>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close device details"
        >
          <X size={19} />
        </button>

      </div>

      <div className="device-details-profile">

        <div className="device-details-image">

          <DeviceIcon
            type={device.type}
            size={55}
          />

        </div>

        <div className="device-details-profile-info">

          <div className="device-details-title">

            <h3>{device.model}</h3>

            <span>{device.id}</span>

          </div>

          <p>{device.brand}</p>

          <span className="device-type-badge">
            {device.type}
          </span>

        </div>

      </div>

      <div className="device-information">

        {information.map((item) => (
          <div
            className="device-information-row"
            key={item.label}
          >

            <span>{item.label}</span>

            <strong>
              {item.value || "—"}
            </strong>

          </div>
        ))}

        <div className="device-information-row">

          <span>Customer</span>

          <strong className="device-customer-info">

            <UserRound size={16} />

            {customer?.name || "Unknown"}

          </strong>

        </div>

        <div className="device-information-row">

          <span>Contact</span>

          <strong className="device-customer-info">

            <Phone size={15} />

            {customer?.phone || "—"}

          </strong>

        </div>

      </div>

      {/* Current Device Status */}

      <section className="device-details-section">

        <div className="device-current-status">

          <h4>Current Status</h4>

          <span
            className={`device-status ${
              getDeviceStatusClass(status)
            }`}
          >
            {status}
          </span>

        </div>

        <div className="device-last-updated">

          <Clock size={13} />

          <span>
            Last updated:{" "}
            {formatCustomerDate(lastUpdated, true)}
          </span>

        </div>

      </section>

      {/* Associated Repair Tickets */}

      <section className="device-details-section">

        <h4>Associated Repair Tickets</h4>

        {displayedRepairs.map((repair) => (
          <div
            className="device-repair-card"
            key={repair.id}
          >

            <div className="device-repair-heading">

              <strong>{repair.id}</strong>

              <span
                className={`device-status ${
                  getDeviceStatusClass(repair.status)
                }`}
              >
                {repair.status}
              </span>

            </div>

            <p>
              {formatCustomerDate(repair.receivedAt)}
            </p>

          </div>
        ))}

        {deviceRepairs.length === 0 && (
          <p className="device-no-repairs">
            No associated repair tickets.
          </p>
        )}

      </section>

      {/* View Full History */}

      {deviceRepairs.length > 2 && (
        <button
          type="button"
          className="device-history-button"
          onClick={() =>
            setShowHistory((previous) => !previous)
          }
        >

          <History size={16} />

          {showHistory
            ? "Show Less"
            : "View Full Device History"}

        </button>
      )}

      {/* Edit Device - Cashier only */}

      {canEdit && (
        <button
          type="button"
          className="device-details-edit"
          onClick={() => onEdit(device)}
        >

          <Pencil size={15} />

          Edit Device

        </button>
      )}

    </aside>
  );
}

export default DeviceDetails;