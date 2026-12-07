import React from "react";

import { Link } from "react-router-dom";

import {
  PackageCheck,
  Phone,
  ChevronRight
} from "lucide-react";

import DeviceIcon from "../DevicesPage/DeviceIcon";

import {
  formatCustomerDate
} from "../../data/customersData";

import "../../styles/CashierDashboard/ReadyForPickup.css";

// Ready For Pickup component
function ReadyForPickup({ repairs = [] }) {
  return (
    <section className="cashier-panel">

      <div className="cashier-panel-header">

        <div>
          <h3>Ready for Pickup</h3>
          <p>Devices awaiting customer collection</p>
        </div>

        <span className="cashier-pickup-count">
          {repairs.length}
        </span>

      </div>

      <div className="cashier-pickup-list">

        {repairs.slice(0, 5).map((repair) => (
          <div
            className="cashier-pickup-item"
            key={repair.id}
          >

            <div className="cashier-pickup-icon">

              <DeviceIcon
                type={repair.device?.type}
                size={24}
              />

            </div>

            <div className="cashier-pickup-info">

              <strong>
                {repair.device?.brand}{" "}
                {repair.device?.model || "Unknown Device"}
              </strong>

              <small>{repair.id}</small>

              <p>
                {repair.customer?.name || "Unknown Customer"}
              </p>

              <div className="cashier-pickup-phone">

                <Phone size={13} />

                {repair.customer?.phone ? (
                  <a href={`tel:${repair.customer.phone}`}>
                    {repair.customer.phone}
                  </a>
                ) : (
                  <span>No phone number</span>
                )}

              </div>

              <small>
                Updated:{" "}
                {formatCustomerDate(repair.updatedAt)}
              </small>

            </div>

            <PackageCheck
              size={20}
              className="cashier-pickup-check"
            />

          </div>
        ))}

        {repairs.length === 0 && (
          <div className="cashier-empty-state">

            <PackageCheck size={32} />

            <p>No devices awaiting pickup.</p>

          </div>
        )}

      </div>

      <Link
        to="/cashier/repairs"
        className="cashier-panel-footer-link"
      >
        View Repair Tickets
        <ChevronRight size={16} />
      </Link>

    </section>
  );
}

export default ReadyForPickup;