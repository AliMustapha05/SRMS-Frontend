import React from "react";

import {
  Wrench,
  Clock3,
  Settings,
  Package,
  TriangleAlert,
  CircleCheck
} from "lucide-react";

import "../../styles/TechnicianDashboard/TechnicianStats.css";

const icons = {
  Wrench,
  Clock3,
  Settings,
  Package,
  TriangleAlert,
  CircleCheck
};

// Technician Stats component
function TechnicianStats({ stats = [] }) {
  return (
    <div className="technician-stats-grid">

      {stats.map((stat) => {
        const Icon = icons[stat.icon] || Wrench;

        return (
          <div
            className="technician-stat-card"
            key={stat.id}
          >

            <div className="technician-stat-header">

              <div
                className={`technician-stat-icon ${stat.color}`}
              >
                <Icon size={22} />
              </div>

            </div>

            <div className="technician-stat-content">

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

export default TechnicianStats;
