import React from "react";
import { Eye } from "lucide-react";

import {
  formatMoney,
  formatBillingDate
} from "../../data/billingData";

import "../../styles/BillingPage/BillingTable.css";

// Payment Table component
function PaymentTable({
  payments,
  invoices,
  onView
}) {
  return (
    <div className="billing-table-wrapper">
      <table className="billing-table">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Invoice ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Received By</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => {
            const invoice = invoices.find(
              (item) => item.id === payment.invoiceId
            );

            return (
              <tr key={payment.id}>
                <td>
                  <strong>{payment.id}</strong>
                </td>

                <td>
                  <button
                    className="billing-id-button"
                    onClick={() => onView(payment.invoiceId)}
                  >
                    {payment.invoiceId}
                  </button>
                </td>

                <td>{invoice?.customerName || "Unknown"}</td>

                <td className="billing-paid-text">
                  {formatMoney(payment.amount)}
                </td>

                <td>{payment.method}</td>

                <td>{payment.receivedBy}</td>

                <td>{formatBillingDate(payment.date)}</td>

                <td>
                  <div className="billing-table-actions">
                    <button
                      title="View Related Invoice"
                      aria-label="View Related Invoice"
                      onClick={() => onView(payment.invoiceId)}
                    >
                      <Eye size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}

          {payments.length === 0 && (
            <tr>
              <td colSpan={8} className="billing-empty">
                No payments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentTable;