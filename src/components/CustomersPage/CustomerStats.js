import React from "react";
import {
  Users,
  MessageCircle,
  Mail,
  CalendarDays
} from "lucide-react";

import "../../styles/CustomersPage/CustomerStats.css";

// Customer Stats component
function CustomerStats({ customers }) {
  const now = new Date();

  const newCustomers = customers.filter((customer) => {
    const created = new Date(customer.createdAt);

    return (
      created.getMonth() === now.getMonth() &&
      created.getFullYear() === now.getFullYear()
    );
  }).length;

  const stats = [
    {
      id: 1,
      title: "Total Customers",
      value: customers.length,
      description: "Registered customers",
      icon: Users,
      color: "blue"
    },
    {
      id: 2,
      title: "WhatsApp Notified",
      value: customers.filter(c => c.whatsappSent).length,
      description: "Customers notified via WhatsApp",
      icon: MessageCircle,
      color: "green"
    },
    {
      id: 3,
      title: "Email Notified",
      value: customers.filter(c => c.emailSent).length,
      description: "Customers notified via email",
      icon: Mail,
      color: "purple"
    },
    {
      id: 4,
      title: "This Month",
      value: newCustomers,
      description: "New customers",
      icon: CalendarDays,
      color: "orange"
    }
  ];

  return (
    <div className="customer-stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="customer-stat-card" key={stat.id}>
            <div className={`customer-stat-icon ${stat.color}`}>
              <Icon size={25} />
            </div>

            <div className="customer-stat-info">
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <small>{stat.description}</small>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CustomerStats;