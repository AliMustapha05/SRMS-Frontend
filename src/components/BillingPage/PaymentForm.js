import React, { useState } from "react";
import { X, Wallet } from "lucide-react";

import {
  paymentMethods,
  formatMoney,
  getInvoiceTotal,
  getInvoicePaid,
  getInvoiceBalance
} from "../../data/billingData";

import "../../styles/BillingPage/BillingForm.css";

// Payment Form component
function PaymentForm({
  invoice,
  payments,
  onClose,
  onSave
}) {
  const balance = getInvoiceBalance(invoice, payments);

  const [amount, setAmount] = useState(balance.toFixed(2));
  const [method, setMethod] = useState("Cash");
  const [error, setError] = useState("");

  const paymentAmount = Number(amount) || 0;

  const newBalance = Math.max(
    0,
    balance - paymentAmount
  );

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !Number.isFinite(paymentAmount) ||
      paymentAmount <= 0
    ) {
      setError("Please enter a valid payment amount.");
      return;
    }

    if (paymentAmount > balance + 0.000001) {
      setError("Payment cannot exceed the remaining balance.");
      return;
    }

    onSave({
      invoiceId: invoice.id,
      amount: paymentAmount,
      method
    });
  };

  return (
    <div className="billing-modal-overlay">
      <div
        className="billing-modal payment-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Record Payment"
      >
        <div className="billing-modal-header">
          <div>
            <h2>Record Payment</h2>
            <p>{invoice.id} — {invoice.customerName}</p>
          </div>

          <button onClick={onClose} aria-label="Close">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <div className="billing-form-summary">
              <div>
                <span>Invoice Total</span>

                <strong>
                  {formatMoney(getInvoiceTotal(invoice))}
                </strong>
              </div>

              <div>
                <span>Previously Paid</span>

                <strong className="billing-paid-text">
                  {formatMoney(
                    getInvoicePaid(invoice.id, payments)
                  )}
                </strong>
              </div>

              <div>
                <span>Remaining Balance</span>

                <strong className="billing-balance-text">
                  {formatMoney(balance)}
                </strong>
              </div>
            </div>

            <label className="billing-payment-field">
              Payment Amount ($)

              <input
                type="number"
                min="0.01"
                max={balance.toFixed(2)}
                step="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError("");
                }}
                required
              />
            </label>

            <label className="billing-payment-field">
              Payment Method

              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                required
              >
                {paymentMethods.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div className="billing-form-summary">
              <div>
                <span>Balance After Payment</span>
                <strong>{formatMoney(newBalance)}</strong>
              </div>
            </div>

            {error && (
              <p className="billing-form-error">{error}</p>
            )}
          </div>

          <div className="billing-modal-footer">
            <button
              type="button"
              className="billing-secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="billing-primary-button"
            >
              <Wallet size={17} />
              Confirm Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentForm;