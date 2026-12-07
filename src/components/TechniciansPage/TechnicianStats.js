import React from "react";

import {
  UsersRound,
  Wrench,
  CircleCheck,
  Clock
} from "lucide-react";

import {
  getTechnicianStats
} from "../../data/techniciansData";

import "../../styles/TechniciansPage/TechnicianStats.css";

// Technician Stats component
function TechnicianStats({ technicians }) {
  const stats = getTechnicianStats(technicians);

  const cards = [
    {
      title: "Total Technicians",
      value: stats.total,
      description: `Active: ${stats.active} | Inactive: ${stats.inactive}`,
      icon: UsersRound,
      color: "blue"
    },
    {
      title: "Currently Assigned",
      value: stats.currentlyAssigned,
      description: "On active repairs",
      icon: Wrench,
      color: "blue"
    },
    {
      title: "Completed This Month",
      value: stats.completedThisMonth,
      description: "Completed repair tickets",
      icon: CircleCheck,
      color: "green"
    },
    {
      title: "Average Completion Time",
      value:
        stats.averageCompletionTime !== null
          ? `${stats.averageCompletionTime} days`
          : "—",
      description: "Based on completed repairs",
      icon: Clock,
      color: "blue"
    }
  ];

  return (
    <div className="technician-stats-grid">

      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            className="technician-stat-card"
            key={card.title}
          >

            <div
              className={`technician-stat-icon ${card.color}`}
            >
              <Icon size={25} />
            </div>

            <div className="technician-stat-info">

              <p>{card.title}</p>

              <h2>{card.value}</h2>

              <span>{card.description}</span>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default TechnicianStats;