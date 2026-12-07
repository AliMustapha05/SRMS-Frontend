import React from "react";

import {
  Users,
  Wrench,
  PackageCheck,
  Wallet,
  CreditCard,
  Clock3
} from "lucide-react";

import { formatMoney } from "../../data/billingData";

import "../../styles/CashierDashboard/CashierStats.css";

const icons = {
  Users,
  Wrench,
  PackageCheck,
  Wallet,
  CreditCard,
  Clock3
};

// Cashier Stats component
function CashierStats({ stats = [] }) {
  return (
    <div className="cashier-stats-grid">

      {stats.map((stat) => {
        const Icon = icons[stat.icon] || Users;

        return (
          <div
            className="cashier-stat-card"
            key={stat.id}
          >

            <div className="cashier-stat-header">

              <div
                className={`cashier-stat-icon ${stat.color}`}
              >
                <Icon size={22} />
              </div>

            </div>

            <div className="cashier-stat-content">

              <p>{stat.title}</p>

              <h2>
                {stat.format === "currency"
                  ? formatMoney(stat.value)
                  : stat.value}
              </h2>

              <small>{stat.description}</small>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default CashierStats;