import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Repair Components
import RepairStats from "../components/RepairsPage/RepairStats";
import RepairFilters from "../components/RepairsPage/RepairFilters";
import RepairTable from "../components/RepairsPage/RepairTable";
import RepairDetails from "../components/RepairsPage/RepairDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import RepairForm from "../components/RepairsPage/RepairForm";
import RepairFullDetails from "../components/RepairsPage/RepairFullDetails";
import RepairPagination from "../components/RepairsPage/RepairPagination";

// Data
import { useAuth } from "../context/AuthContext";

import { customersData } from "../data/customersData";
import { devicesData } from "../data/devicesData";
import { techniciansData } from "../data/techniciansData";
import {
  repairsData,
  generateRepairId,
  createRepairUpdate
} from "../data/repairsData";
import { hasPermission } from "../data/permissionsData";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/RepairsPage/Repairs.css";

const initialFilters = {
  search: "",
  status: "all",
  priority: "all",
  technician: "all",
  fromDate: "",
  toDate: ""
};

// Connect a repair with its device, customer and technician
const connectRepair = (repair) => {

  const device = devicesData.find(
    (device) => device.id === repair.deviceId
  );

  const customer = customersData.find(
    (customer) => customer.id === device?.customerId
  );

  const technician = techniciansData.find(
    (technician) => technician.id === repair.technicianId
  );

  return {
    ...repair,
    device,
    customer,
    technician
  };
};

// Connect all mock data
const initialRepairs = repairsData.map(connectRepair);

// Repairs page
function Repairs({ role = "Admin" }) {

  // Permissions
  const canCreateRepairs = hasPermission(
    role,
    "createRepairs"
  );

  const canEditRepairs = hasPermission(
    role,
    "editRepairs"
  );

  const canAssignTechnicians = hasPermission(
    role,
    "assignTechnicians"
  );

  const canUpdateRepairs = hasPermission(
    role,
    "updateRepairs"
  );

  const canViewAISuggestions = hasPermission(
    role,
    "viewAISuggestions"
  );

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const location = useLocation();

  // Repair tickets for this session (mock data)
  const [repairs, setRepairs] = useState(initialRepairs);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [filters, setFilters] = useState(initialFilters);

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Right-side details panel
  const [selectedRepair, setSelectedRepair] = useState(
    null
  );

  // Full details modal
  const [fullDetailsRepair, setFullDetailsRepair] =
    useState(null);

  // Add and Edit modal - opened directly from cashier quick actions
  const [showForm, setShowForm] = useState(
    canCreateRepairs && location.state?.action === "add"
  );

  const [formMode, setFormMode] = useState("add");

  const [editingRepair, setEditingRepair] = useState(null);

  // Open Add Repair
  const handleAddRepair = () => {
    if (!canCreateRepairs) return;

    setEditingRepair(null);
    setFormMode("add");
    setShowForm(true);
  };

  // Open Edit Repair
  const handleEditRepair = (repair) => {
    if (!canEditRepairs) return;

    setFullDetailsRepair(null);
    setEditingRepair(repair);
    setFormMode("edit");
    setShowForm(true);
  };

  // Save new or edited repair ticket
  const handleSaveRepair = (formData) => {
    const isEdit = formMode === "edit" && editingRepair;

    if (isEdit ? !canEditRepairs : !canCreateRepairs) return;

    const now = new Date().toISOString();
    const employeeName = currentEmployee?.name || role;

    // Only employees allowed to assign can change the technician
    const technicianId = canAssignTechnicians
      ? formData.technicianId
      : editingRepair?.technicianId || "";

    const technician = techniciansData.find(
      (item) => item.id === technicianId
    );

    let savedRepair;

    if (isEdit) {
      const updates = [...(editingRepair.updates || [])];

      if (technicianId !== editingRepair.technicianId) {
        updates.push(
          createRepairUpdate(
            { updates },
            technician
              ? `Technician assigned: ${technician.name}`
              : "Technician unassigned",
            employeeName
          )
        );
      }

      updates.push(
        createRepairUpdate(
          { updates },
          "Repair ticket updated",
          employeeName
        )
      );

      savedRepair = connectRepair({
        ...editingRepair,
        deviceId: formData.deviceId,
        problem: formData.problem.trim(),
        priority: formData.priority,
        technicianId,
        updatedAt: now,
        updates
      });

      setRepairs((previous) =>
        previous.map((repair) =>
          repair.id === savedRepair.id ? savedRepair : repair
        )
      );
    } else {
      const updates = [
        {
          id: 1,
          title: "Repair ticket created",
          date: now,
          by: employeeName,
          status: "Received"
        }
      ];

      if (technician) {
        updates.push({
          id: 2,
          title: `Technician assigned: ${technician.name}`,
          date: now,
          by: employeeName
        });
      }

      savedRepair = connectRepair({
        id: generateRepairId(repairs),
        deviceId: formData.deviceId,
        technicianId,
        status: "Received",
        priority: formData.priority,
        problem: formData.problem.trim(),
        diagnosis: "",
        repairNotes: "",
        partsUsed: [],
        receivedAt: now,
        updatedAt: now,
        completedAt: null,
        aiSuggestions: [],
        updates
      });

      setRepairs((previous) => [savedRepair, ...previous]);
      handleReset();
    }

    setSelectedRepair(savedRepair);
    setShowForm(false);
  };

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

  // Filter repair tickets
  const filteredRepairs = repairs.filter((repair) => {

    const query = filters.search.trim().toLowerCase();

    const matchesSearch = [
      repair.id,
      repair.customer?.name,
      repair.customer?.phone,
      repair.device?.brand,
      repair.device?.model,
      repair.device?.serialNumber,
      repair.device?.imei,
      repair.technician?.name
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

    const matchesStatus =
      filters.status === "all" ||
      repair.status === filters.status;

    const matchesPriority =
      filters.priority === "all" ||
      repair.priority === filters.priority;

    const matchesTechnician =
      filters.technician === "all" ||
      (
        filters.technician === "unassigned" &&
        !repair.technicianId
      ) ||
      repair.technicianId === filters.technician;

    const receivedDate = new Date(repair.receivedAt);

    const fromDate = filters.fromDate
      ? new Date(`${filters.fromDate}T00:00:00`)
      : null;

    const toDate = filters.toDate
      ? new Date(`${filters.toDate}T23:59:59.999`)
      : null;

    const matchesFromDate =
      !fromDate || receivedDate >= fromDate;

    const matchesToDate =
      !toDate || receivedDate <= toDate;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesTechnician &&
      matchesFromDate &&
      matchesToDate
    );
  });

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;

  const displayedRepairs = filteredRepairs.slice(
    startIndex,
    startIndex + pageSize
  );

  const canOpenForm =
    formMode === "add"
      ? canCreateRepairs
      : canEditRepairs;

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
          placeholder="Search repair tickets..."
        />

        <main className="repairs-page">

          {/* Breadcrumb */}
          <div className="repairs-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>Repairs</span>
          </div>

          {/* Page Heading */}
          <div className="repairs-page-heading">

            <div>
              <h1>Repair Tickets</h1>

              <p>
                {canCreateRepairs
                  ? "Manage and track all repair tickets in the system."
                  : "View and monitor repair tickets in the system."}
              </p>
            </div>

            {canCreateRepairs && (
              <button
                className="add-repair-button"
                onClick={handleAddRepair}
              >
                <Plus size={19} />
                New Repair Ticket
              </button>
            )}

          </div>

          {/* Statistics */}
          <RepairStats repairs={repairs} />

          {/* Main Layout */}
          <div className="repairs-layout">

            <div className="repairs-directory">

              <RepairFilters
                filters={filters}
                technicians={techniciansData}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
              />

              <RepairTable
                key={`${currentPage}-${JSON.stringify(filters)}`}
                repairs={displayedRepairs}
                startIndex={startIndex}
                selectedId={selectedRepair?.id}
                onView={setSelectedRepair}
                onEdit={handleEditRepair}
                onFullDetails={setFullDetailsRepair}
                canEdit={canEditRepairs}
              />

              <RepairPagination
                currentPage={currentPage}
                totalRepairs={filteredRepairs.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </div>

            {/* Details Pop-up */}
            {selectedRepair && (
              <DetailsModal onClose={() => setSelectedRepair(null)}>
                <RepairDetails
                  repair={selectedRepair}
                  onClose={() => setSelectedRepair(null)}
                  onFullDetails={setFullDetailsRepair}
                  canEdit={canEditRepairs}
                  canAssign={canAssignTechnicians}
                  canUpdateStatus={canUpdateRepairs}
                  showAISuggestions={canViewAISuggestions}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {/* Add and Edit Form */}
      {canOpenForm && showForm && (
        <RepairForm
          mode={formMode}
          repair={editingRepair}
          customers={customersData}
          devices={devicesData}
          technicians={techniciansData}
          canAssign={canAssignTechnicians}
          canUpdateStatus={canUpdateRepairs}
          onClose={() => setShowForm(false)}
          onSave={handleSaveRepair}
        />
      )}

      {/* Full Details Modal */}
      {fullDetailsRepair && (
        <RepairFullDetails
          repair={fullDetailsRepair}
          onClose={() => setFullDetailsRepair(null)}
          onEdit={handleEditRepair}
          canEdit={canEditRepairs}
          canAssign={canAssignTechnicians}
          canUpdateStatus={canUpdateRepairs}
          showAISuggestions={canViewAISuggestions}
        />
      )}

    </div>
  );
}

export default Repairs;