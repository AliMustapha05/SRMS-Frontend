import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Device Components
import DeviceStats from "../components/DevicesPage/DeviceStats";
import DeviceFilters from "../components/DevicesPage/DeviceFilters";
import DeviceTable from "../components/DevicesPage/DeviceTable";
import DeviceDetails from "../components/DevicesPage/DeviceDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import DeviceForm from "../components/DevicesPage/DeviceForm";
import DevicePagination from "../components/DevicesPage/DevicePagination";

// Mock Data
import { useAuth } from "../context/AuthContext";

import { customersData } from "../data/customersData";
import { devicesData } from "../data/devicesData";
import { hasPermission } from "../data/permissionsData";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/DevicesPage/Devices.css";

const initialFilters = {
  search: "",
  type: "all",
  brand: "all",
  customer: "all"
};

// Devices page
function Devices({ role = "Admin" }) {

  // Permissions
  const canManageDevices = hasPermission(
    role,
    "manageDevices"
  );

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const location = useLocation();

  // Devices for this session (mock data)
  const [devices, setDevices] = useState(devicesData);

  // Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filters
  const [filters, setFilters] = useState(initialFilters);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Device Details
  const [selectedDevice, setSelectedDevice] = useState(
    null
  );

  // Add and Edit Form
  // Opened directly from the cashier quick actions
  const [showForm, setShowForm] = useState(
    canManageDevices && location.state?.action === "add"
  );
  const [formMode, setFormMode] = useState("add");
  const [editingDevice, setEditingDevice] = useState(null);

  // Open Add Device Form
  const handleAddDevice = () => {
    if (!canManageDevices) return;

    setEditingDevice(null);
    setFormMode("add");
    setShowForm(true);
  };

  // Open Edit Device Form
  const handleEditDevice = (device) => {
    if (!canManageDevices) return;

    setEditingDevice(device);
    setFormMode("edit");
    setShowForm(true);
  };

  // Save new or edited device
  const handleSaveDevice = (formData) => {
    if (!canManageDevices) return;

    const now = new Date().toISOString();

    if (formMode === "edit" && editingDevice) {
      const updatedDevice = {
        ...editingDevice,
        ...formData,
        updatedAt: now
      };

      setDevices((previous) =>
        previous.map((device) =>
          device.id === updatedDevice.id
            ? updatedDevice
            : device
        )
      );

      setSelectedDevice(updatedDevice);
    } else {
      const maximumId = devices.reduce(
        (maximum, device) =>
          Math.max(
            maximum,
            Number(device.id.split("-").pop()) || 0
          ),
        0
      );

      const newDevice = {
        ...formData,
        id: `DEV-${String(maximumId + 1).padStart(3, "0")}`,
        createdAt: now,
        updatedAt: now
      };

      setDevices((previous) => [newDevice, ...previous]);
      setSelectedDevice(newDevice);
      handleReset();
    }

    setShowForm(false);
  };

  // View Device Details
  const handleViewDevice = (device) => {
    setSelectedDevice(device);
  };

  // Change Filters
  const handleFilterChange = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value
    }));

    setCurrentPage(1);
  };

  // Reset Filters
  const handleReset = () => {
    setFilters(initialFilters);
    setCurrentPage(1);
  };

  // Filter Devices
  const filteredDevices = devices.filter((device) => {

    const customer = customersData.find(
      (c) => c.id === device.customerId
    );

    const query = filters.search.trim().toLowerCase();

    const matchesSearch = [
      device.id,
      device.type,
      device.brand,
      device.model,
      device.serialNumber,
      device.imei,
      customer?.name,
      customer?.phone
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

    const matchesType =
      filters.type === "all" ||
      device.type === filters.type;

    const matchesBrand =
      filters.brand === "all" ||
      device.brand === filters.brand;

    const matchesCustomer =
      filters.customer === "all" ||
      device.customerId === filters.customer;

    return (
      matchesSearch &&
      matchesType &&
      matchesBrand &&
      matchesCustomer
    );
  });

  // Pagination
  const startIndex = (currentPage - 1) * pageSize;

  const displayedDevices = filteredDevices.slice(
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
          placeholder="Search devices..."
        />

        <main className="devices-page">

          {/* Breadcrumb */}
          <div className="devices-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>Devices</span>
          </div>

          {/* Page Heading */}
          <div className="devices-page-heading">

            <div>
              <h1>Devices</h1>

              <p>
                {canManageDevices
                  ? "Manage all devices in the system."
                  : "View all registered devices in the system."}
              </p>
            </div>

            {canManageDevices && (
              <button
                className="add-device-button"
                onClick={handleAddDevice}
              >
                <Plus size={19} />
                Add Device
              </button>
            )}

          </div>

          {/* Statistics */}
          <DeviceStats devices={devices} />

          {/* Devices Layout */}
          <div className="devices-layout">

            <div className="devices-directory">

              <DeviceFilters
                devices={devices}
                customers={customersData}
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
              />

              <DeviceTable
                devices={displayedDevices}
                customers={customersData}
                selectedId={selectedDevice?.id}
                onView={handleViewDevice}
                onEdit={handleEditDevice}
                canEdit={canManageDevices}
              />

              <DevicePagination
                currentPage={currentPage}
                totalDevices={filteredDevices.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </div>

            {/* Details Pop-up */}
            {selectedDevice && (
              <DetailsModal onClose={() => setSelectedDevice(null)}>
                <DeviceDetails
                  key={selectedDevice.id}
                  device={selectedDevice}
                  customers={customersData}
                  onClose={() => setSelectedDevice(null)}
                  onEdit={handleEditDevice}
                  canEdit={canManageDevices}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {/* Add and Edit Device Modal */}
      {canManageDevices && showForm && (
        <DeviceForm
          mode={formMode}
          device={editingDevice}
          customers={customersData}
          onClose={() => setShowForm(false)}
          onSave={handleSaveDevice}
        />
      )}

    </div>
  );
}

export default Devices;