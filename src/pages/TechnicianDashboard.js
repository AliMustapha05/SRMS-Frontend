import React, { useEffect, useState } from "react";

import { CalendarDays } from "lucide-react";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import TechnicianStats from "../components/TechnicianDashboard/TechnicianStats";
import AssignedRepairs from "../components/TechnicianDashboard/AssignedRepairs";
import TechnicianWorkload from "../components/TechnicianDashboard/TechnicianWorkload";
import RecentActivity from "../components/TechnicianDashboard/RecentActivity";

import { getTechnicianStats } from "../utils/technicianDashboardHelpers";

import { getTechnicianDashboard } from "../services/dashboardService";
import { getErrorMessage } from "../services/api";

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

  // Dashboard data from the backend
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    // Load dashboard data
    async function loadDashboard() {
      try {
        const data = await getTechnicianDashboard(employee.id);

        if (isMounted) {
          setDashboard(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            getErrorMessage(err, "Unable to load the dashboard.")
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [employee.id]);

  const activeRepairs = dashboard?.activeRepairs || [];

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

          {loading && (
            <p className="dashboard-status-message">
              Loading dashboard...
            </p>
          )}

          {error && (
            <p className="dashboard-status-message error" role="alert">
              {error}
            </p>
          )}

          {dashboard && (
            <>
              <TechnicianStats
                stats={getTechnicianStats(dashboard.summary)}
              />

              <div className="technician-main-grid">

                <AssignedRepairs repairs={filteredRepairs} />

                <TechnicianWorkload workload={dashboard.workload} />

              </div>

              <RecentActivity activities={dashboard.activities} />
            </>
          )}

        </div>

      </main>

    </div>
  );
}

export default TechnicianDashboard;
