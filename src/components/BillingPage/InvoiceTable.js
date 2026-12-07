import React from "react";
import { Eye, Wallet } from "lucide-react";

import {
  formatMoney,
  formatBillingDate,
  getInvoiceTotal,
  getInvoicePaid,
  getInvoiceBalance,
  getInvoiceStatus,
  getInvoiceStatusClass
} from "../../data/billingData";

import "../../styles/BillingPage/BillingTable.css";

// Invoice Table component
function InvoiceTable({
  invoices,
  payments,
  selectedId,
  onView,
  onPayment,
  canManageBilling = false
}) {
  return (
    <div className="billing-table-wrapper">

      <table className="billing-table">

        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Customer / Device</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {invoices.map((invoice) => (
            <tr
              key={invoice.id}
              className={
                selectedId === invoice.id
                  ? "billing-selected-row"
                  : ""
              }
            >

              <td>
                <button
                  type="button"
                  className="billing-id-button"
                  onClick={() => onView(invoice.id)}
                >
                  {invoice.id}
                </button>
              </td>

              <td>
                <strong>{invoice.customerName}</strong>
                <small>{invoice.deviceName}</small>
              </td>

              <td>
                {formatMoney(getInvoiceTotal(invoice))}
              </td>

              <td className="billing-paid-text">
                {formatMoney(
                  getInvoicePaid(invoice.id, payments)
                )}
              </td>

              <td>
                {formatMoney(
                  getInvoiceBalance(invoice, payments)
                )}
              </td>

              <td>
                <span
                  className={`billing-status ${
                    getInvoiceStatusClass(invoice, payments)
                  }`}
                >
                  {getInvoiceStatus(invoice, payments)}
                </span>
              </td>

              <td>
                {formatBillingDate(invoice.createdAt)}
              </td>

              <td>

                <div className="billing-table-actions">

                  {/* View Invoice - Admin and Cashier */}

                  <button
                    type="button"
                    title="View Invoice"
                    aria-label="View Invoice"
                    onClick={() => onView(invoice.id)}
                  >
                    <Eye size={17} />
                  </button>

                  {/* Record Payment - Cashier only */}

                  {canManageBilling && (
                    <button
                      type="button"
                      title="Record Payment"
                      aria-label="Record Payment"
                      disabled={
                        getInvoiceStatus(invoice, payments) === "Paid"
                      }
                      onClick={() => onPayment(invoice)}
                    >
                      <Wallet size={17} />
                    </button>
                  )}

                </div>

              </td>

            </tr>
          ))}

          {invoices.length === 0 && (
            <tr>
              <td colSpan={8} className="billing-empty">
                No invoices found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default InvoiceTable;