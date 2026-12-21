import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Shared Repair Components
import RepairFilters from "../components/RepairsPage/RepairFilters";
import RepairTable from "../components/RepairsPage/RepairTable";
import RepairDetails from "../components/RepairsPage/RepairDetails";
import RepairFullDetails from "../components/RepairsPage/RepairFullDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import RepairPagination from "../components/RepairsPage/RepairPagination";

// Technician Repair Components
import UpdateRepairStatus from "../components/TechnicianRepairs/UpdateRepairStatus";
import DiagnosisForm from "../components/TechnicianRepairs/DiagnosisForm";
import PartsUsed from "../components/TechnicianRepairs/PartsUsed";
import AddPartForm from "../components/TechnicianRepairs/AddPartForm";

// Data
import {
  repairsData,
  technicianStatuses,
  createRepairUpdate
} from "../data/repairsData";

import {
  inventoryData,
  getPartById
} from "../data/inventoryData";

import {
  getTechnicianAssignedRepairs,
  sortRepairsByPriority
} from "../data/technicianRepairsData";

import { hasPermission } from "../data/permissionsData";
import { useAuth } from "../context/AuthContext";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/TechnicianRepairs/MyRepairs.css";

const initialFilters = {
  search: "",
  status: "all",
  priority: "all",
  fromDate: "",
  toDate: ""
};

// Statuses shown on the My Repairs page
const myRepairStatuses = ["Received", ...technicianStatuses];

// My Repairs page
function MyRepairs() {

  // Logged-in technician
  const {
    currentEmployee,
    role,
    navigation,
    dashboardPath
  } = useAuth();

  // Permissions
  const canUpdateRepairs = hasPermission(role, "updateRepairs");
  const canRecordDiagnosis = hasPermission(role, "recordDiagnosis");
  const canUseParts = hasPermission(role, "useParts");
  const canViewAISuggestions = hasPermission(role, "viewAISuggestions");

  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Repairs and inventory for this session (mock data)
  const [repairs, setRepairs] = useState(repairsData);
  const [parts, setParts] = useState(inventoryData);

  const [filters, setFilters] = useState(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Active repairs assigned to this technician
  const myRepairs = sortRepairsByPriority(
    getTechnicianAssignedRepairs(
      currentEmployee.id,
      repairs
    ).filter((repair) =>
      myRepairStatuses.includes(repair.status)
    )
  );

  // Selected repair - opened from the dashboard if provided
  const [selectedId, setSelectedId] = useState(
    location.state?.repairId || myRepairs[0]?.id || null
  );

  // Device & Problem pop-up (closing it keeps the repair
  // selected in the Repair Workspace)
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [fullDetailsId, setFullDetailsId] = useState(null);
  const [addPartOpen, setAddPartOpen] = useState(false);

  const selectedRepair = myRepairs.find(
    (repair) => repair.id === selectedId
  );

  const fullDetailsRepair = myRepairs.find(
    (repair) => repair.id === fullDetailsId
  );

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

  // Update a repair and add a timeline entry
  const updateRepair = (repairId, changes, title, status) => {
    setRepairs((previous) =>
      previous.map((repair) => {
        if (repair.id !== repairId) return repair;

        const update = createRepairUpdate(
          repair,
          title,
          currentEmployee.name,
          status
        );

        return {
          ...repair,
          ...changes,
          updatedAt: update.date,
          updates: [...(repair.updates || []), update]
        };
      })
    );
  };

  // Update repair status
  const handleUpdateStatus = (status, note) => {
    if (!canUpdateRepairs || !selectedRepair) return;

    updateRepair(
      selectedRepair.id,
      { status },
      note
        ? `Status changed to ${status} - ${note}`
        : `Status changed to ${status}`,
      status
    );
  };

  // Save diagnosis and repair notes
  const handleSaveDiagnosis = (formData) => {
    if (!canRecordDiagnosis || !selectedRepair) return;

    updateRepair(
      selectedRepair.id,
      formData,
      selectedRepair.diagnosis
        ? "Diagnosis updated"
        : "Diagnosis recorded"
    );
  };

  // Record a part used and reduce inventory stock
  const handleAddPart = ({ partId, quantity }) => {
    if (!canUseParts || !selectedRepair) return;

    const part = parts.find((item) => item.id === partId);

    if (!part || part.quantity < quantity) return;

    setParts((previous) =>
      previous.map((item) =>
        item.id === partId
          ? { ...item, quantity: item.quantity - quantity }
          : item
      )
    );

    const currentParts = selectedRepair.partsUsed || [];

    const existingPart = currentParts.find(
      (item) => item.partId === partId
    );

    const partsUsed = existingPart
      ? currentParts.map((item) =>
          item.partId === partId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      : [...currentParts, { partId, quantity }];

    updateRepair(
      selectedRepair.id,
      { partsUsed },
      `Part used: ${part.name} × ${quantity}`
    );

    setAddPartOpen(false);
  };

  // Remove a part and return it to inventory stock
  const handleRemovePart = (partId) => {
    if (!canUseParts || !selectedRepair) return;

    const usedPart = (selectedRepair.partsUsed || []).find(
      (item) => item.partId === partId
    );

    if (!usedPart) return;

    setParts((previous) =>
      previous.map((item) =>
        item.id === partId
          ? { ...item, quantity: item.quantity + usedPart.quantity }
          : item
      )
    );

    updateRepair(
      selectedRepair.id,
      {
        partsUsed: selectedRepair.partsUsed.filter(
          (item) => item.partId !== partId
        )
      },
      `Part removed: ${getPartById(partId)?.name || partId}`
    );
  };

  // Filter assigned repairs
  const filteredRepairs = myRepairs.filter((repair) => {

    const query = filters.search.trim().toLowerCase();

    const matchesSearch = [
      repair.id,
      repair.problem,
      repair.device?.type,
      repair.device?.brand,
      repair.device?.model,
      repair.device?.serialNumber,
      repair.device?.imei
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

    const matchesStatus =
      filters.status === "all" ||
      repair.status === filters.status;

    const matchesPriority =
      filters.priority === "all" ||
      repair.priority === filters.priority;

    const receivedDate = new Date(repair.receivedAt);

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
      (!fromDate || receivedDate >= fromDate) &&
      (!toDate || receivedDate <= toDate)
    );
  });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredRepairs.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * pageSize;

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
          placeholder="Search my repairs..."
        />

        <main className="my-repairs-page">

          {/* Breadcrumb */}
          <div className="my-repairs-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>My Repairs</span>
          </div>

          {/* Page Heading */}
          <div className="my-repairs-page-heading">

            <div>
              <h1>My Repairs</h1>

              <p>
                Diagnose devices, update repair progress and
                record the parts you use.
              </p>
            </div>

            <div className="my-repairs-count">
              <strong>{myRepairs.length}</strong>
              active repairs assigned to you
            </div>

          </div>

          {/* Main Layout */}
          <div className="my-repairs-layout">

            <div className="my-repairs-directory">

              <RepairFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                statuses={myRepairStatuses}
                showTechnicianFilter={false}
                searchPlaceholder="Search by repair number, device or problem..."
              />

              <RepairTable
                repairs={displayedRepairs}
                startIndex={startIndex}
                selectedId={selectedRepair?.id}
                onView={(repair) => {
                  setSelectedId(repair.id);
                  setDetailsOpen(true);
                }}
                onFullDetails={(repair) =>
                  setFullDetailsId(repair.id)
                }
                showCustomer={false}
                showTechnician={false}
                emptyMessage="No active repairs assigned to you."
              />

              <RepairPagination
                currentPage={safePage}
                totalRepairs={filteredRepairs.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </div>

            {/* Device and problem information (pop-up) */}
            {selectedRepair && detailsOpen && (
              <DetailsModal onClose={() => setDetailsOpen(false)}>
                <RepairDetails
                  repair={selectedRepair}
                  title="Device & Problem"
                  onClose={() => setDetailsOpen(false)}
                  onFullDetails={(repair) =>
                    setFullDetailsId(repair.id)
                  }
                  showCustomer={false}
                  showAISuggestions={canViewAISuggestions}
                />
              </DetailsModal>
            )}

          </div>

          {/* Repair Workspace */}
          <div className="my-repairs-workspace-title">

            <h2>Repair Workspace</h2>

            {selectedRepair && (
              <span>{selectedRepair.id}</span>
            )}

          </div>

          {selectedRepair ? (

            <div className="my-repairs-workspace">

              <UpdateRepairStatus
                key={`status-${selectedRepair.id}-${selectedRepair.status}`}
                repair={selectedRepair}
                onUpdateStatus={handleUpdateStatus}
                canUpdate={canUpdateRepairs}
              />

              <DiagnosisForm
                key={`diagnosis-${selectedRepair.id}`}
                repair={selectedRepair}
                onSave={handleSaveDiagnosis}
                canEdit={canRecordDiagnosis}
              />

              <PartsUsed
                repair={selectedRepair}
                parts={parts}
                onAddPart={() => setAddPartOpen(true)}
                onRemovePart={handleRemovePart}
                canUseParts={canUseParts}
              />

            </div>

          ) : (

            <div className="my-repairs-empty-workspace">
              Select a repair from the table to start working
              on it.
            </div>

          )}

        </main>

      </div>

      {/* Full Details Modal */}
      {fullDetailsRepair && (
        <RepairFullDetails
          repair={fullDetailsRepair}
          parts={parts}
          onClose={() => setFullDetailsId(null)}
          showCustomer={false}
          showAISuggestions={canViewAISuggestions}
        />
      )}

      {/* Add Part Modal */}
      {canUseParts && addPartOpen && selectedRepair && (
        <AddPartForm
          repair={selectedRepair}
          parts={parts}
          onClose={() => setAddPartOpen(false)}
          onSave={handleAddPart}
        />
      )}

    </div>
  );
}

export default MyRepairs;
