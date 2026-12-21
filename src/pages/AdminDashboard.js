
import React, { useEffect, useState } from "react";
import {
  CalendarDays, ChevronDown
} from "lucide-react";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";
import StatsCards from "../components/AdminDashboard/StatsCards";
import RepairStatusChart from "../components/AdminDashboard/RepairStatusChart";
import MonthlyRepairChart from "../components/AdminDashboard/MonthlyRepairChart";
import RevenueChart from "../components/AdminDashboard/RevenueChart";
import RecentRepairs from "../components/AdminDashboard/RecentRepairs";
import LowStockParts from "../components/AdminDashboard/LowStockParts";
import TechnicianWorkload from "../components/AdminDashboard/TechnicianWorkload";
import BottomStats from "../components/AdminDashboard/BottomStats";

import {
  getRepairStatusChart,
  getTechnicianWorkloadChart,
  getRecentRepairRows,
  getAdminStats,
  getBusinessMetrics
} from "../utils/adminDashboardHelpers";

import { getAdminDashboard } from "../services/dashboardService";
import { getErrorMessage } from "../services/api";

import { useAuth } from "../context/AuthContext";

import "../styles/AdminDashboard/AdminDashboard.css";

// Admin Dashboard page
function AdminDashboard() {

  // Logged-in employee
  const { currentEmployee, navigation } = useAuth();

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
        const data = await getAdminDashboard();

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
  }, []);

  // Date range: last month until today
  const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

  const today = new Date();

  const lastMonth = new Date();
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  const dateRange =
    `${formatDate(lastMonth)} - ${formatDate(today)}`;

  const recentRepairs = dashboard
    ? getRecentRepairRows(dashboard.recentRepairs)
    : [];

  const filteredRepairs = recentRepairs.filter((repair) =>
    Object.values(repair).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="admin-dashboard">
      <Sidebar
        navigation={navigation}
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <Header
          employee={currentEmployee}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          search={search}
          onSearchChange={setSearch}
          notifications={dashboard?.notifications || []}
        />

        <main className="admin-content">
          <div className="admin-welcome">
            <div>
              <h1>Welcome back, {currentEmployee?.name}</h1>
              <p>Here's what's happening with your repair shop today.</p>
            </div>

            <div className="admin-date-display">
              <CalendarDays size={17} />
              <span>{dateRange}</span>
              <ChevronDown size={16} />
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
              <StatsCards stats={getAdminStats(dashboard)} />

              <div className="admin-charts-grid">
                <RepairStatusChart
                  data={getRepairStatusChart(dashboard.statusCounts)}
                />
                <MonthlyRepairChart data={dashboard.monthlyRepairs} />
                <RevenueChart data={dashboard.weeklyRevenue} />
              </div>

              <div className="admin-details-grid">
                <RecentRepairs repairs={filteredRepairs} />
                <LowStockParts parts={dashboard.lowStockParts} />
                <TechnicianWorkload
                  technicians={getTechnicianWorkloadChart(
                    dashboard.technicianWorkload
                  )}
                />
              </div>

              <BottomStats
                metrics={getBusinessMetrics(dashboard.metrics)}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
