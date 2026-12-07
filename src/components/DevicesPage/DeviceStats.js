import React from "react";
import { Smartphone, MoreHorizontal } from "lucide-react";
import DeviceIcon from "./DeviceIcon";

import { deviceTypes } from "../../data/devicesData";

import "../../styles/DevicesPage/DeviceStats.css";

// Device Stats component
function DeviceStats({ devices }) {
  const total = devices.length;

  const stats = [
    {
      title: "Total Devices",
      type: "Total",
      value: total,
      description: "All registered devices"
    },

    ...deviceTypes.map((type) => {
      const count = devices.filter(
        (device) => device.type === type
      ).length;

      const percentage = total
        ? ((count / total) * 100).toFixed(1)
        : "0.0";

      return {
        title: type === "Other" ? "Other" : `${type}s`,
        type: type,
        value: count,
        description: `${percentage}% of total`
      };
    })
  ];

  return (
    <div className="device-stats-grid">
      {stats.map((stat) => (
        <div className="device-stat-card" key={stat.type}>

          <div className="device-stat-icon">
            {stat.type === "Total" ? (
              <Smartphone size={28} />
            ) : stat.type === "Other" ? (
              <MoreHorizontal size={28} />
            ) : (
              <DeviceIcon type={stat.type} size={28} />
            )}
          </div>

          <div className="device-stat-info">
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
            <small>{stat.description}</small>
          </div>

        </div>
      ))}
    </div>
  );
}

export default DeviceStats;