import React from "react";

import {
  Users,
  Wrench,
  Wallet,
  ShieldCheck,
  UserCheck,
  UserX
} from "lucide-react";

import {
  getEmployeeStats
} from "../../data/employeesData";

import "../../styles/EmployeesPage/EmployeeStats.css";

// Employee Stats component
function EmployeeStats({ employees }) {
  const stats = getEmployeeStats(employees);

  const cards = [
    {
      title: "Total Employees",
      value: stats.total,
      icon: Users,
      color: "blue"
    },
    {
      title: "Technicians",
      value: stats.technicians,
      icon: Wrench,
      color: "purple"
    },
    {
      title: "Cashiers",
      value: stats.cashiers,
      icon: Wallet,
      color: "orange"
    },
    {
      title: "Administrators",
      value: stats.admins,
      icon: ShieldCheck,
      color: "blue"
    },
    {
      title: "Active Accounts",
      value: stats.active,
      icon: UserCheck,
      color: "green"
    },
    {
      title: "Inactive Accounts",
      value: stats.inactive,
      icon: UserX,
      color: "red"
    }
  ];

  return (
    <div className="employee-stats-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            className="employee-stat-card"
            key={card.title}
          >
            <div
              className={`employee-stat-icon ${card.color}`}
            >
              <Icon size={23} />
            </div>

            <div>
              <p>{card.title}</p>
              <h2>{card.value}</h2>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default EmployeeStats;