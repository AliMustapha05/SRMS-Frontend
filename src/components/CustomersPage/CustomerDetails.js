import React from "react";

import {
  X,
  UserRound,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Smartphone,
  Laptop,
  Tablet,
  Pencil,
  Monitor,
  Wrench
} from "lucide-react";

import { formatCustomerDate } from "../../data/customersData";

import { getDevicesByCustomer } from "../../data/devicesData";

import {
  repairsData,
  getRepairClass
} from "../../data/repairsData";

import "../../styles/CustomersPage/CustomerDetails.css";

const deviceIcons = {
  Smartphone,
  Laptop,
  Tablet,
  Desktop: Monitor,
  Other: Wrench
};

// Customer Details component
function CustomerDetails({
  customer,
  onClose,
  onEdit,
  canEdit = false
}) {

  if (!customer) return null;

  // Retrieve all devices belonging to this customer
  const customerDevices = getDevicesByCustomer(customer.id);

  // Retrieve all repairs belonging to the customer's devices
  const customerRepairs = repairsData
    .filter((repair) =>
      customerDevices.some(
        (device) => device.id === repair.deviceId
      )
    )
    .sort(
      (a, b) =>
        new Date(b.receivedAt) -
        new Date(a.receivedAt)
    );

  return (
    <aside className="customer-details-panel">

      <div className="customer-details-header">

        <h3>Customer Details</h3>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close customer details"
        >
          <X size={19} />
        </button>

      </div>

      {/* Customer Profile */}

      <div className="customer-profile">

        <div className="customer-profile-avatar">

          <UserRound size={30} />

        </div>

        <div className="customer-profile-info">

          <h3>{customer.name}</h3>

          <p>

            <Phone size={14} />

            {customer.phone}

          </p>

          <p>

            <Mail size={14} />

            {customer.email || "No email"}

          </p>

          <p>

            <MapPin size={14} />

            {customer.address || "No address"}

          </p>

          <p>

            <MessageCircle size={14} />

            WhatsApp:

            <span
              className={
                customer.whatsappSent
                  ? "notification-yes"
                  : "notification-no"
              }
            >

              {customer.whatsappSent
                ? "Sent"
                : "Not Sent"}

            </span>

          </p>

          <p>

            <Mail size={14} />

            Email:

            <span
              className={
                customer.emailSent
                  ? "notification-yes"
                  : "notification-no"
              }
            >

              {customer.emailSent
                ? "Sent"
                : "Not Sent"}

            </span>

          </p>

        </div>

      </div>

      {/* Customer Information */}

      <section className="customer-details-section">

        <h4>Customer Information</h4>

        <div className="customer-information-item">

          <span>Customer ID</span>

          <p>{customer.id}</p>

        </div>

        <div className="customer-information-item">

          <span>Created At</span>

          <p>
            {formatCustomerDate(
              customer.createdAt,
              true
            )}
          </p>

        </div>

        <div className="customer-information-item">

          <span>Last Updated</span>

          <p>
            {formatCustomerDate(
              customer.updatedAt,
              true
            )}
          </p>

        </div>

      </section>

      {/* Associated Devices */}

      <section className="customer-details-section">

        <div className="customer-section-heading">

          <h4>Associated Devices</h4>

          <span>
            {customerDevices.length} devices
          </span>

        </div>

        {customerDevices.map((device) => {

          const Icon =
            deviceIcons[device.type] || Wrench;

          return (
            <div
              className="customer-device-item"
              key={device.id}
            >

              <div className="customer-device-icon">

                <Icon size={22} />

              </div>

              <div>

                <strong>
                  {device.brand} {device.model}
                </strong>

                <p>{device.type}</p>

              </div>

            </div>
          );
        })}

        {customerDevices.length === 0 && (
          <p className="customer-details-empty">
            No associated devices.
          </p>
        )}

      </section>

      {/* Repair History */}

      <section className="customer-details-section">

        <div className="customer-section-heading">

          <h4>Repair History</h4>

          <span>
            {customerRepairs.length} repairs
          </span>

        </div>

        {customerRepairs.map((repair) => {

          const device = customerDevices.find(
            (item) => item.id === repair.deviceId
          );

          const Icon =
            deviceIcons[device?.type] || Wrench;

          return (
            <div
              className="customer-repair-item"
              key={repair.id}
            >

              <div className="customer-repair-icon">

                <Icon size={19} />

              </div>

              <div className="customer-repair-info">

                <strong>{repair.id}</strong>

                <p>
                  {device
                    ? `${device.brand} ${device.model}`
                    : "Unknown device"}
                </p>

                <p>
                  {formatCustomerDate(
                    repair.receivedAt
                  )}
                </p>

              </div>

              <span
                className={`customer-repair-status ${
                  getRepairClass(repair.status)
                }`}
              >

                {repair.status}

              </span>

            </div>
          );
        })}

        {customerRepairs.length === 0 && (
          <p className="customer-details-empty">
            No repair history.
          </p>
        )}

      </section>

      {/* Edit Customer - Cashier only */}

      {canEdit && (
        <button
          type="button"
          className="customer-details-edit"
          onClick={() => onEdit(customer)}
        >

          <Pencil size={16} />

          Edit Customer

        </button>
      )}

    </aside>
  );
}

export default CustomerDetails;