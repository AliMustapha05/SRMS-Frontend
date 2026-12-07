import React from "react";

import {
  Smartphone,
  Hourglass,
  Clock,
  Settings,
  CircleCheck,
  CircleX
} from "lucide-react";

import "../../styles/RepairsPage/RepairStats.css";

// Repair Stats component
function RepairStats({ repairs }) {

  const stats = [
    {
      title: "Total Tickets",
      value: repairs.length,
      icon: Smartphone,
      color: "blue"
    },
    {
      title: "Received",
      status: "Received",
      icon: Hourglass,
      color: "blue"
    },
    {
      title: "In Progress",
      status: "In Progress",
      icon: Clock,
      color: "blue"
    },
    {
      title: "Waiting for Parts",
      status: "Waiting for Parts",
      icon: Settings,
      color: "blue"
    },
    {
      title: "Ready for Pickup",
      status: "Ready for Pickup",
      icon: CircleCheck,
      color: "green"
    },
    {
      title: "Cancelled",
      status: "Cancelled",
      icon: CircleX,
      color: "red"
    }
  ];

  return (
    <div className="repair-stats-grid">

      {stats.map((stat) => {

        const Icon = stat.icon;

        const value = stat.status
          ? repairs.filter(
              repair => repair.status === stat.status
            ).length
          : stat.value;

        return (
          <div className="repair-stat-card" key={stat.title}>

            <div className={`repair-stat-icon ${stat.color}`}>
              <Icon size={26} />
            </div>

            <div className="repair-stat-info">
              <p>{stat.title}</p>
              <h2>{value}</h2>
              <small>Repair tickets</small>
            </div>

          </div>
        );
      })}

    </div>
  );
}

export default RepairStats;