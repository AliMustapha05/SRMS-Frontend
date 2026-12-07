import React, { useState } from "react";

import { CalendarDays } from "lucide-react";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import TechnicianStats from "../components/TechnicianDashboard/TechnicianStats";
import AssignedRepairs from "../components/TechnicianDashboard/AssignedRepairs";
import TechnicianWorkload from "../components/TechnicianDashboard/TechnicianWorkload";
import RecentActivity from "../components/TechnicianDashboard/RecentActivity";

import {
  getTechnicianDashboardStats,
  getTechnicianActiveRepairs,
  getTechnicianWorkloadSummary,
  getTechnicianActivity
} from "../data/technicianDashboardData";

import { useAuth } from "../context/AuthContext";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/TechnicianDashboard/TechnicianDashboard.css";

// Technician Dashboard page
function TechnicianDashboard() {

  // Logged-in technician
  const {
    currentEmployee: employee,
    navigation
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const stats = getTechnicianDashboardStats(employee.id);

  const activeRepairs = getTechnicianActiveRepairs(employee.id);

  const workload = getTechnicianWorkloadSummary(employee);

  const activities = getTechnicianActivity(employee.id);

  const searchValue = search.trim().toLowerCase();

  // Search assigned repairs
  const filteredRepairs = activeRepairs.filter((repair) =>
    [
      repair.id,
      repair.device?.type,
      repair.device?.brand,
      repair.device?.model,
      repair.problem,
      repair.status,
      repair.priority
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(searchValue)
    )
  );

  // Notifications for high priority repairs
  const notifications = activeRepairs
    .filter((repair) => repair.priority === "High")
    .map((repair) => ({
      id: repair.id,
      message: `High priority: ${repair.id} - ${
        repair.device?.brand || ""
      } ${repair.device?.model || ""}`,
      read: false
    }));

  const today = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  );

  return (
    <div className="admin-dashboard technician-dashboard">

      <Sidebar
        navigation={navigation}
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <main className="admin-main">

        <Header
          employee={employee}
          onMenuClick={() => setSidebarOpen(true)}
          search={search}
          onSearchChange={setSearch}
          placeholder="Search assigned repairs..."
          notifications={notifications}
        />

        <div className="admin-content technician-content">

          <div className="technician-breadcrumb">
            Dashboard
          </div>

          <div className="technician-welcome">

            <div>

              <h1>Technician Dashboard</h1>

              <p>
                Welcome back, {employee.name}.
                Here are your assigned repairs and workload.
              </p>

            </div>

            <div className="technician-date">

              <CalendarDays size={18} />

              <span>{today}</span>

            </div>

          </div>

          <TechnicianStats stats={stats} />

          <div className="technician-main-grid">

            <AssignedRepairs repairs={filteredRepairs} />

            <TechnicianWorkload workload={workload} />

          </div>

          <RecentActivity activities={activities} />

        </div>

      </main>

    </div>
  );
}

export default TechnicianDashboard;
