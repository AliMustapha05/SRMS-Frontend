import React from "react";

import { Activity } from "lucide-react";

import {
  formatCustomerDate
} from "../../data/customersData";

import "../../styles/TechnicianDashboard/RecentActivity.css";

// Recent Activity component
function RecentActivity({ activities = [] }) {
  return (
    <section className="technician-panel">

      <div className="technician-panel-header">

        <div>
          <h3>Recent Activity</h3>
          <p>Latest updates on your repairs</p>
        </div>

      </div>

      <div className="technician-activity-list">

        {activities.map((activity) => (
          <div
            className="technician-activity-item"
            key={activity.key}
          >

            <div className="technician-activity-icon">
              <Activity size={16} />
            </div>

            <div className="technician-activity-content">

              <strong>{activity.title}</strong>

              <span>
                {activity.repairId} · {activity.deviceName}
              </span>

              <small>
                {formatCustomerDate(activity.date, true)} ·
                By {activity.by}
              </small>

            </div>

          </div>
        ))}

        {activities.length === 0 && (
          <p className="technician-empty-state">
            No recent activity.
          </p>
        )}

      </div>

    </section>
  );
}

export default RecentActivity;
