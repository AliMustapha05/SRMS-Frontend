import React, { useState } from "react";

import {
  Plus,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import TechnicianStats from "../components/TechniciansPage/TechnicianStats";
import TechnicianFilters from "../components/TechniciansPage/TechnicianFilters";
import TechnicianTable from "../components/TechniciansPage/TechnicianTable";
import TechnicianDetails from "../components/TechniciansPage/TechnicianDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import TechnicianForm from "../components/TechniciansPage/TechnicianForm";
import TechnicianPagination from "../components/TechniciansPage/TechnicianPagination";

import { useAuth } from "../context/AuthContext";

import {
  techniciansData
} from "../data/techniciansData";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/TechniciansPage/Technicians.css";

// Technicians page
function Technicians() {

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [technicians, setTechnicians] = useState(
    techniciansData
  );

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("all");

  const [status, setStatus] = useState("all");

  const [selectedId, setSelectedId] = useState(
    null
  );

  const [formOpen, setFormOpen] = useState(false);

  const [editingTechnician, setEditingTechnician] =
    useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Selected technician
  const selectedTechnician = technicians.find(
    (technician) => technician.id === selectedId
  );

  // Search and filters
  const filteredTechnicians = technicians.filter(
    (technician) => {

      const searchValue = search.trim().toLowerCase();

      const matchesSearch = [
        technician.id,
        technician.name,
        technician.email,
        technician.phone
      ].some((value) =>
        value.toLowerCase().includes(searchValue)
      );

      const matchesRole =
        role === "all" || technician.role === role;

      let matchesStatus = true;

      if (status === "active") {
        matchesStatus = technician.active;
      } else if (status === "inactive") {
        matchesStatus = !technician.active;
      } else if (status !== "all") {
        matchesStatus = technician.status === status;
      }

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    }
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTechnicians.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const displayedTechnicians =
    filteredTechnicians.slice(
      (safePage - 1) * pageSize,
      safePage * pageSize
    );

  // Search change
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Role filter
  const handleRoleChange = (value) => {
    setRole(value);
    setCurrentPage(1);
  };

  // Status filter
  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  // Reset filters
  const handleReset = () => {
    setSearch("");
    setRole("all");
    setStatus("all");
    setCurrentPage(1);
  };

  // Open add form
  const handleAdd = () => {
    setEditingTechnician(null);
    setFormOpen(true);
  };

  // Open edit form
  const handleEdit = (technician) => {
    setEditingTechnician(technician);
    setFormOpen(true);
  };

  // Close form
  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingTechnician(null);
  };

  // View technician details
  const handleView = (technician) => {
    setSelectedId(technician.id);
  };

  // Toggle account activation - local preview only
  const handleToggleActive = (id) => {

    setTechnicians((previous) =>
      previous.map((technician) => {

        if (technician.id !== id) {
          return technician;
        }

        const active = !technician.active;

        return {
          ...technician,
          active,
          status: active
            ? technician.status
            : "Offline"
        };
      })
    );
  };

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
          onMenuClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          search={search}
          onSearchChange={handleSearchChange}
        />

        <main className="technicians-page">

          {/* Breadcrumb */}

          <div className="technician-breadcrumb">

            <Link to={dashboardPath}>Dashboard</Link>

            <ChevronRight size={15} />

            <span>Technicians</span>

          </div>

          {/* Page Heading */}

          <div className="technician-page-heading">

            <div>

              <h1>Technicians</h1>

              <p>
                Manage your technicians, their assignments
                and performance.
              </p>

            </div>

            <button
              className="technician-add-button"
              onClick={handleAdd}
            >
              <Plus size={19} />
              Add Technician
            </button>

          </div>

          {/* Main Layout */}

          <div
            className="technicians-layout"
          >

            <div className="technicians-main-content">

              <TechnicianStats
                technicians={technicians}
              />

              <div className="technicians-table-panel">

                <TechnicianFilters
                  search={search}
                  setSearch={handleSearchChange}
                  role={role}
                  setRole={handleRoleChange}
                  status={status}
                  setStatus={handleStatusChange}
                  onReset={handleReset}
                />

                <TechnicianTable
                  technicians={displayedTechnicians}
                  selectedId={selectedId}
                  onView={handleView}
                  onEdit={handleEdit}
                  onToggleActive={handleToggleActive}
                />

                <TechnicianPagination
                  currentPage={safePage}
                  totalItems={filteredTechnicians.length}
                  pageSize={pageSize}
                  onPageChange={setCurrentPage}
                />

              </div>

            </div>

            {selectedTechnician && (
              <DetailsModal onClose={() => setSelectedId(null)}>
                <TechnicianDetails
                  technician={selectedTechnician}
                  onClose={() => setSelectedId(null)}
                  onEdit={handleEdit}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {/* Add and Edit Technician Form */}

      {formOpen && (
        <TechnicianForm
          technician={editingTechnician}
          onClose={handleCloseForm}
        />
      )}

    </div>
  );
}

export default Technicians;