import React, { useEffect, useState } from "react";

import { CalendarDays } from "lucide-react";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import CashierStats from "../components/CashierDashboard/CashierStats";
import QuickActions from "../components/CashierDashboard/QuickActions";
import RecentRepairTickets from "../components/CashierDashboard/RecentRepairTickets";
import ReadyForPickup from "../components/CashierDashboard/ReadyForPickup";
import RecentPayments from "../components/CashierDashboard/RecentPayments";

import { getCashierStats } from "../utils/cashierDashboardHelpers";

import { getCashierDashboard } from "../services/dashboardService";
import { getErrorMessage } from "../services/api";

import { useAuth } from "../context/AuthContext";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/CashierDashboard/CashierDashboard.css";

// Cashier Dashboard page
function CashierDashboard() {

  // Logged-in cashier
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
        const data = await getCashierDashboard();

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

  const recentRepairs = dashboard?.recentRepairs || [];

  const readyRepairs = dashboard?.readyForPickup || [];

  const recentPayments = dashboard?.recentPayments || [];

  const searchValue = search.trim().toLowerCase();

  // Check if a repair matches the search text
  const matchesRepair = (repair) => {
    return [
      repair.id,
      repair.device?.brand,
      repair.device?.model,
      repair.customer?.name,
      repair.customer?.phone,
      repair.technician?.name,
      repair.status
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(searchValue)
    );
  };

  const filteredRepairs = recentRepairs.filter(
    matchesRepair
  );

  const filteredReadyRepairs = readyRepairs.filter(
    matchesRepair
  );

  const filteredPayments = recentPayments.filter(
    (payment) =>
      [
        payment.id,
        payment.invoiceId,
        payment.customerName,
        payment.deviceName,
        payment.method
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(searchValue)
      )
  );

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
    <div className="admin-dashboard cashier-dashboard">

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
          placeholder="Search repairs or payments..."
        />

        <div className="admin-content cashier-content">

          <div className="cashier-breadcrumb">
            Dashboard
          </div>

          <div className="cashier-welcome">

            <div>

              <h1>Cashier Dashboard</h1>

              <p>
                Welcome back, {employee.name}.
                Manage your daily operations.
              </p>

            </div>

            <div className="cashier-date">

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
            <CashierStats stats={getCashierStats(dashboard.summary)} />
          )}

          <QuickActions />

          {dashboard && (
            <>
              <RecentRepairTickets
                repairs={filteredRepairs}
              />

              <div className="cashier-bottom-grid">

                <ReadyForPickup
                  repairs={filteredReadyRepairs}
                />

                <RecentPayments
                  payments={filteredPayments}
                />

              </div>
            </>
          )}

        </div>

      </main>

    </div>
  );
}

export default CashierDashboard;
