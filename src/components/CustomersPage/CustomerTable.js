import React from "react";
import {
  Eye,
  Pencil,
  Check,
  X
} from "lucide-react";

import { formatCustomerDate } from "../../data/customersData";

import "../../styles/CustomersPage/CustomerTable.css";

// Notification Indicator component
function NotificationIndicator({ sent }) {
  return (
    <span
      className={`customer-notification-indicator ${
        sent ? "sent" : "not-sent"
      }`}
      title={sent ? "Sent" : "Not sent"}
      aria-label={sent ? "Sent" : "Not sent"}
    >
      {sent ? <Check size={12} /> : <X size={12} />}
    </span>
  );
}

// Customer Table component
function CustomerTable({
  customers,
  startIndex,
  selectedId,
  onView,
  onEdit,
  canEdit = false
}) {
  return (
    <div className="customer-table-wrapper">

      <table className="customer-table">

        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>WhatsApp Sent</th>
            <th>Email Sent</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer, index) => (
            <tr
              key={customer.id}
              className={
                selectedId === customer.id ? "selected" : ""
              }
            >
              <td>{startIndex + index + 1}</td>

              <td className="customer-name-cell">
                {customer.name}
              </td>

              <td>{customer.phone}</td>

              <td className="customer-email-cell">
                {customer.email || "—"}
              </td>

              <td>
                <NotificationIndicator
                  sent={customer.whatsappSent}
                />
              </td>

              <td>
                <NotificationIndicator
                  sent={customer.emailSent}
                />
              </td>

              <td>
                {formatCustomerDate(customer.createdAt)}
              </td>

              <td>
                <div className="customer-table-actions">

                  {/* View Customer - Admin and Cashier */}
                  <button
                    type="button"
                    className="customer-view-button"
                    onClick={() => onView(customer)}
                    title="View customer"
                    aria-label={`View ${customer.name}`}
                  >
                    <Eye size={16} />
                  </button>

                  {/* Edit Customer - Cashier only */}
                  {canEdit && (
                    <button
                      type="button"
                      className="customer-edit-button"
                      onClick={() => onEdit(customer)}
                      title="Edit customer"
                      aria-label={`Edit ${customer.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                  )}

                </div>
              </td>
            </tr>
          ))}

          {customers.length === 0 && (
            <tr>
              <td colSpan={8} className="customer-empty-table">
                No customers found.
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>
  );
}

export default CustomerTable;