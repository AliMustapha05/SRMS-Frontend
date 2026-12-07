import React from "react";

import { Link } from "react-router-dom";

import {
  Wallet,
  ChevronRight
} from "lucide-react";

import {
  formatMoney,
  formatBillingDate
} from "../../data/billingData";

import "../../styles/CashierDashboard/RecentPayments.css";

// Recent Payments component
function RecentPayments({ payments = [] }) {
  return (
    <section className="cashier-panel">

      <div className="cashier-panel-header">

        <div>
          <h3>Recent Payments</h3>
          <p>Latest customer transactions</p>
        </div>

        <Wallet
          size={22}
          className="cashier-payment-heading-icon"
        />

      </div>

      <div className="cashier-payment-list">

        {payments.map((payment) => (
          <div
            className="cashier-payment-item"
            key={payment.id}
          >

            <div className="cashier-payment-icon">
              <Wallet size={20} />
            </div>

            <div className="cashier-payment-info">

              <strong>{payment.customerName}</strong>

              <small>
                {payment.invoiceId} · {payment.method}
              </small>

              <small>
                {formatBillingDate(payment.date)}
              </small>

            </div>

            <div className="cashier-payment-amount">

              <strong>
                {formatMoney(payment.amount)}
              </strong>

              <small>{payment.id}</small>

            </div>

          </div>
        ))}

        {payments.length === 0 && (
          <div className="cashier-empty-state">
            No payments recorded.
          </div>
        )}

      </div>

      <Link
        to="/cashier/billing"
        className="cashier-panel-footer-link"
      >
        View All Payments
        <ChevronRight size={16} />
      </Link>

    </section>
  );
}

export default RecentPayments;