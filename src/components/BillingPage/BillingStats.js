import React from "react";

import {
  FileText,
  Wallet,
  Clock,
  FileWarning
} from "lucide-react";

import {
  getBillingStats,
  formatMoney
} from "../../data/billingData";

import "../../styles/BillingPage/BillingStats.css";

// Billing Stats component
function BillingStats({ invoices, payments }) {
  const stats = getBillingStats(invoices, payments);

  const cards = [
    {
      title: "Total Invoiced",
      value: formatMoney(stats.totalInvoiced),
      description: `${stats.totalInvoices} invoices`,
      icon: FileText,
      color: "blue"
    },
    {
      title: "Total Received",
      value: formatMoney(stats.totalReceived),
      description: "Received payments",
      icon: Wallet,
      color: "green"
    },
    {
      title: "Outstanding Balance",
      value: formatMoney(stats.outstandingBalance),
      description: "Remaining payments",
      icon: Clock,
      color: "orange"
    },
    {
      title: "Unpaid Invoices",
      value: stats.unpaidInvoices,
      description: "No payment received",
      icon: FileWarning,
      color: "red"
    }
  ];

  return (
    <div className="billing-stats-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="billing-stat-card" key={card.title}>
            <div className={`billing-stat-icon ${card.color}`}>
              <Icon size={24} />
            </div>

            <div className="billing-stat-info">
              <span>{card.title}</span>
              <h2>{card.value}</h2>
              <p>{card.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BillingStats;