import React from "react";

import {
  X,
  FileText,
  Wallet,
  Printer,
  Receipt
} from "lucide-react";

import {
  formatMoney,
  formatBillingDate,
  getInvoiceSubtotal,
  getInvoiceTotal,
  getInvoicePaid,
  getInvoiceBalance,
  getInvoiceStatus,
  getInvoiceStatusClass,
  getInvoicePayments
} from "../../data/billingData";

import "../../styles/BillingPage/InvoiceDetails.css";

// Invoice Details component
function InvoiceDetails({
  invoice,
  payments,
  onClose,
  onPayment,
  canManageBilling = false,
  canPrint = true
}) {

  if (!invoice) return null;

  const total = getInvoiceTotal(invoice);
  const paid = getInvoicePaid(invoice.id, payments);
  const balance = getInvoiceBalance(invoice, payments);
  const status = getInvoiceStatus(invoice, payments);

  const invoicePayments = getInvoicePayments(
    invoice.id,
    payments
  );

  const percentage =
    total > 0 ? Math.min(100, (paid / total) * 100) : 100;

  return (
    <aside className="billing-details">

      <div className="billing-details-header">

        <h3>Invoice Details</h3>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={19} />
        </button>

      </div>

      {/* Invoice Profile */}

      <div className="billing-invoice-profile">

        <div className="billing-invoice-icon">
          <FileText size={30} />
        </div>

        <div>

          <h3>{invoice.id}</h3>

          <p>{formatBillingDate(invoice.createdAt)}</p>

          <span
            className={`billing-status ${
              getInvoiceStatusClass(invoice, payments)
            }`}
          >
            {status}
          </span>

        </div>

      </div>

      {/* Customer Information */}

      <section className="billing-details-section">

        <h4>Customer Information</h4>

        <div className="billing-detail-row">
          <span>Customer</span>
          <strong>{invoice.customerName}</strong>
        </div>

        <div className="billing-detail-row">
          <span>Device</span>
          <strong>{invoice.deviceName}</strong>
        </div>

        <div className="billing-detail-row">
          <span>Repair Ticket</span>
          <strong>{invoice.repairId}</strong>
        </div>

        <div className="billing-detail-row">
          <span>Created By</span>
          <strong>{invoice.createdBy}</strong>
        </div>

      </section>

      {/* Invoice Items */}

      <section className="billing-details-section">

        <h4>Invoice Items</h4>

        {invoice.items.map((item, index) => (
          <div className="billing-invoice-item" key={index}>

            <div>

              <strong>{item.description}</strong>

              <small>
                {item.quantity} × {formatMoney(item.price)}
              </small>

            </div>

            <strong>
              {formatMoney(item.quantity * item.price)}
            </strong>

          </div>
        ))}

        <div className="billing-detail-row">

          <span>Subtotal</span>

          <strong>
            {formatMoney(getInvoiceSubtotal(invoice))}
          </strong>

        </div>

        <div className="billing-detail-row">

          <span>Discount</span>

          <strong>
            {formatMoney(invoice.discount || 0)}
          </strong>

        </div>

        <div className="billing-detail-row billing-total-row">

          <span>Total</span>

          <strong>{formatMoney(total)}</strong>

        </div>

      </section>

      {/* Payment Summary */}

      <section className="billing-details-section">

        <h4>Payment Summary</h4>

        <div className="billing-detail-row">

          <span>Amount Paid</span>

          <strong className="billing-paid-text">
            {formatMoney(paid)}
          </strong>

        </div>

        <div className="billing-detail-row">

          <span>Remaining Balance</span>

          <strong className="billing-balance-text">
            {formatMoney(balance)}
          </strong>

        </div>

        <div className="billing-payment-progress">

          <div style={{ width: `${percentage}%` }} />

        </div>

        <p className="billing-progress-label">
          {percentage.toFixed(0)}% paid
        </p>

      </section>

      {/* Payment History */}

      <section className="billing-details-section">

        <h4>Payment History</h4>

        {invoicePayments.map((payment) => (
          <div className="billing-history-item" key={payment.id}>

            <div className="billing-history-icon">
              <Receipt size={18} />
            </div>

            <div className="billing-history-info">

              <strong>{payment.id}</strong>

              <small>{payment.method}</small>

              <small>
                {formatBillingDate(payment.date)}
              </small>

            </div>

            <strong className="billing-paid-text">
              {formatMoney(payment.amount)}
            </strong>

          </div>
        ))}

        {invoicePayments.length === 0 && (
          <p className="billing-no-payments">
            No payments recorded.
          </p>
        )}

      </section>

      {/* Invoice Actions */}

      <div className="billing-details-buttons">

        {/* Record Payment - Cashier only */}

        {canManageBilling && (
          <button
            type="button"
            className="billing-primary-button"
            disabled={status === "Paid"}
            onClick={() => onPayment(invoice)}
          >
            <Wallet size={17} />
            Record Payment
          </button>
        )}

        {/* Print Invoice - Admin and Cashier */}

        {canPrint && (
          <button
            type="button"
            className="billing-secondary-button"
            onClick={() => window.print()}
          >
            <Printer size={17} />
            Print Invoice
          </button>
        )}

      </div>

    </aside>
  );
}

export default InvoiceDetails;