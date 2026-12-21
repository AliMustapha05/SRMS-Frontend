import React from "react";

import { Link } from "react-router-dom";

import {
  UserPlus,
  Smartphone,
  Wrench,
  ReceiptText,
  ArrowRight
} from "lucide-react";

import {
  cashierQuickActions
} from "../../utils/cashierDashboardHelpers";

import "../../styles/CashierDashboard/QuickActions.css";

const icons = {
  UserPlus,
  Smartphone,
  Wrench,
  ReceiptText
};

// Quick Actions component
function QuickActions() {
  return (
    <section className="cashier-panel">

      <div className="cashier-panel-header">

        <div>
          <h3>Quick Actions</h3>
          <p>Access frequently used operations</p>
        </div>

      </div>

      <div className="cashier-quick-actions-grid">

        {cashierQuickActions.map((action) => {
          const Icon = icons[action.icon] || Wrench;

          return (
            <Link
              key={action.id}
              to={action.path}
              state={{ action: "add" }}
              className="cashier-quick-action"
            >

              <div
                className={`cashier-action-icon ${action.color}`}
              >
                <Icon size={22} />
              </div>

              <div className="cashier-action-info">

                <strong>{action.title}</strong>

                <small>{action.description}</small>

              </div>

              <ArrowRight
                size={17}
                className="cashier-action-arrow"
              />

            </Link>
          );
        })}

      </div>

    </section>
  );
}

export default QuickActions;