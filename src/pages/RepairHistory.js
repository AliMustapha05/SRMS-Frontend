import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Shared Components
import TechnicianStats from "../components/TechnicianDashboard/TechnicianStats";
import RepairFilters from "../components/RepairsPage/RepairFilters";
import RepairTable from "../components/RepairsPage/RepairTable";
import RepairDetails from "../components/RepairsPage/RepairDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import RepairFullDetails from "../components/RepairsPage/RepairFullDetails";
import RepairPagination from "../components/RepairsPage/RepairPagination";

// Data
import { finishedRepairStatuses } from "../data/repairsData";

import {
  getTechnicianCompletedRepairs
} from "../data/technicianRepairsData";

import { hasPermission } from "../data/permissionsData";
import { useAuth } from "../context/AuthContext";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/TechnicianRepairs/RepairHistory.css";

const initialFilters = {
  search: "",
  status: "all",
  priority: "all",
  fromDate: "",
  toDate: ""
};

// Repair History page
function RepairHistory() {

  // Logged-in technician
  const {
    currentEmployee,
    role,
    navigation,
    dashboardPath
  } = useAuth();

  const canViewAISuggestions = hasPermission(
    role,
    "viewAISuggestions"
  );

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [filters, setFilters] = useState(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Repairs finished by this technician
  const completedRepairs = getTechnicianCompletedRepairs(
    currentEmployee.id
  );

  const [selectedId, setSelectedId] = useState(
    null
  );

  const [fullDetailsId, setFullDetailsId] = useState(null);

  const selectedRepair = completedRepairs.find(
    (repair) => repair.id === selectedId
  );

  const fullDetailsRepair = completedRepairs.find(
    (repair) => repair.id === fullDetailsId
  );

  // History statistics
  const stats = [
    {
      id: 1,
      title: "Total Completed",
      value: completedRepairs.length,
      icon: "CircleCheck",
      color: "green",
      description: "Repairs you have finished"
    },
    {
      id: 2,
      title: "Delivered",
      value: completedRepairs.filter(
        (repair) => repair.status === "Completed"
      ).length,
      icon: "Wrench",
      color: "blue",
      description: "Collected by customers"
    },
    {
      id: 3,
      title: "Ready for Pickup",
      value: completedRepairs.filter(
        (repair) => repair.status === "Ready for Pickup"
      ).length,
      icon: "Clock3",
      color: "orange",
      description: "Awaiting customer collection"
    },
    {
      id: 4,
      title: "Parts Used",
      value: completedRepairs.reduce(
        (sum, repair) =>
          sum +
          (repair.partsUsed || []).reduce(
            (total, part) => total + part.quantity,
            0
          ),
        0
      ),
      icon: "Package",
      color: "purple",
      description: "Units used in these repairs"
    }
  ];

  // Update filters
  const handleFilterChange = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value
    }));

    setCurrentPage(1);
  };

  // Reset filters
  const handleReset = () => {
    setFilters(initialFilters);
    setCurrentPage(1);
  };

  // Filter repair history
  const filteredRepairs = completedRepairs.filter((repair) => {

    const query = filters.search.trim().toLowerCase();

    const matchesSearch = [
      repair.id,
      repair.problem,
      repair.diagnosis,
      repair.device?.type,
      repair.device?.brand,
      repair.device?.model
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

    const matchesStatus =
      filters.status === "all" ||
      repair.status === filters.status;

    const matchesPriority =
      filters.priority === "all" ||
      repair.priority === filters.priority;

    // Filter by completion date
    const finishedDate = new Date(
      repair.completedAt || repair.updatedAt
    );

    const fromDate = filters.fromDate
      ? new Date(`${filters.fromDate}T00:00:00`)
      : null;

    const toDate = filters.toDate
      ? new Date(`${filters.toDate}T23:59:59.999`)
      : null;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      (!fromDate || finishedDate >= fromDate) &&
      (!toDate || finishedDate <= toDate)
    );
  });

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;

  const displayedRepairs = filteredRepairs.slice(
    startIndex,
    startIndex + pageSize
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
          search={filters.search}
          onSearchChange={(value) =>
            handleFilterChange("search", value)
          }
          placeholder="Search repair history..."
        />

        <main className="repair-history-page">

          {/* Breadcrumb */}
          <div className="repair-history-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>Repair History</span>
          </div>

          {/* Page Heading */}
          <div className="repair-history-page-heading">

            <div>
              <h1>Repair History</h1>

              <p>
                Review your completed repairs, diagnoses,
                parts used and AI suggestions.
              </p>
            </div>

          </div>

          {/* Statistics */}
          <div className="repair-history-stats">
            <TechnicianStats stats={stats} />
          </div>

          {/* Main Layout */}
          <div className="repair-history-layout">

            <div className="repair-history-directory">

              <RepairFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                statuses={finishedRepairStatuses}
                showTechnicianFilter={false}
                searchPlaceholder="Search by repair number, device, problem or diagnosis..."
              />

              <RepairTable
                repairs={displayedRepairs}
                startIndex={startIndex}
                selectedId={selectedRepair?.id}
                onView={(repair) => setSelectedId(repair.id)}
                onFullDetails={(repair) =>
                  setFullDetailsId(repair.id)
                }
                showCustomer={false}
                showTechnician={false}
                emptyMessage="No completed repairs found."
              />

              <RepairPagination
                currentPage={currentPage}
                totalRepairs={filteredRepairs.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </div>

            {selectedRepair && (
              <DetailsModal onClose={() => setSelectedId(null)}>
                <RepairDetails
                  repair={selectedRepair}
                  onClose={() => setSelectedId(null)}
                  onFullDetails={(repair) =>
                    setFullDetailsId(repair.id)
                  }
                  showCustomer={false}
                  showAISuggestions={canViewAISuggestions}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {/* Full Details Modal */}
      {fullDetailsRepair && (
        <RepairFullDetails
          repair={fullDetailsRepair}
          onClose={() => setFullDetailsId(null)}
          showCustomer={false}
          showAISuggestions={canViewAISuggestions}
        />
      )}

    </div>
  );
}

export default RepairHistory;
