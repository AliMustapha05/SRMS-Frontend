import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus, ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Customer Components
import CustomerStats from "../components/CustomersPage/CustomerStats";
import CustomerFilters from "../components/CustomersPage/CustomerFilters";
import CustomerTable from "../components/CustomersPage/CustomerTable";
import CustomerDetails from "../components/CustomersPage/CustomerDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import CustomerForm from "../components/CustomersPage/CustomerForm";
import CustomerPagination from "../components/CustomersPage/CustomerPagination";

// Mock Data
import { useAuth } from "../context/AuthContext";

import { customersData } from "../data/customersData";
import { hasPermission } from "../data/permissionsData";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/CustomersPage/Customers.css";

// Customers page
function Customers({ role = "Admin" }) {

  // Permissions
  const canManageCustomers = hasPermission(
    role,
    "manageCustomers"
  );

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const location = useLocation();

  // Customers for this session (mock data)
  const [customers, setCustomers] = useState(customersData);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Search and filters
  const [search, setSearch] = useState("");
  const [whatsappFilter, setWhatsappFilter] = useState("all");
  const [emailFilter, setEmailFilter] = useState("all");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Customer details panel
  const [selectedCustomer, setSelectedCustomer] = useState(
    null
  );

  // Add and Edit form
  // Opened directly from the cashier quick actions
  const [showForm, setShowForm] = useState(
    canManageCustomers && location.state?.action === "add"
  );
  const [formMode, setFormMode] = useState("add");
  const [editingCustomer, setEditingCustomer] = useState(null);

  // Open Add Customer form
  const handleAddCustomer = () => {
    if (!canManageCustomers) return;

    setEditingCustomer(null);
    setFormMode("add");
    setShowForm(true);
  };

  // Open Edit Customer form
  const handleEditCustomer = (customer) => {
    if (!canManageCustomers) return;

    setEditingCustomer(customer);
    setFormMode("edit");
    setShowForm(true);
  };

  // Save new or edited customer
  const handleSaveCustomer = (formData) => {
    if (!canManageCustomers) return;

    const now = new Date().toISOString();

    if (formMode === "edit" && editingCustomer) {
      const updatedCustomer = {
        ...editingCustomer,
        ...formData,
        updatedAt: now
      };

      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === updatedCustomer.id
            ? updatedCustomer
            : customer
        )
      );

      setSelectedCustomer(updatedCustomer);
    } else {
      const maximumId = customers.reduce(
        (maximum, customer) =>
          Math.max(
            maximum,
            Number(customer.id.split("-").pop()) || 0
          ),
        0
      );

      const newCustomer = {
        ...formData,
        id: `CUS-${String(maximumId + 1).padStart(3, "0")}`,
        whatsappSent: false,
        emailSent: false,
        createdAt: now,
        updatedAt: now
      };

      setCustomers((previous) => [newCustomer, ...previous]);
      setSelectedCustomer(newCustomer);
      handleReset();
    }

    setShowForm(false);
  };

  // Open customer details
  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
  };

  // Search
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // WhatsApp filter
  const handleWhatsappChange = (value) => {
    setWhatsappFilter(value);
    setCurrentPage(1);
  };

  // Email filter
  const handleEmailChange = (value) => {
    setEmailFilter(value);
    setCurrentPage(1);
  };

  // Reset all filters
  const handleReset = () => {
    setSearch("");
    setWhatsappFilter("all");
    setEmailFilter("all");
    setCurrentPage(1);
  };

  // Filter customer data
  const filteredCustomers = customers.filter((customer) => {

    const query = search.trim().toLowerCase();

    const matchesSearch = [
      customer.id,
      customer.name,
      customer.phone,
      customer.email
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );

    const matchesWhatsapp =
      whatsappFilter === "all" ||
      (whatsappFilter === "sent" && customer.whatsappSent) ||
      (whatsappFilter === "not-sent" && !customer.whatsappSent);

    const matchesEmail =
      emailFilter === "all" ||
      (emailFilter === "sent" && customer.emailSent) ||
      (emailFilter === "not-sent" && !customer.emailSent);

    return matchesSearch && matchesWhatsapp && matchesEmail;
  });

  // Get customers for current page
  const startIndex = (currentPage - 1) * pageSize;

  const displayedCustomers = filteredCustomers.slice(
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
          search={search}
          onSearchChange={handleSearchChange}
        />

        <main className="customers-page">

          {/* Breadcrumb */}
          <div className="customers-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>Customers</span>
          </div>

          {/* Page Heading */}
          <div className="customers-page-heading">

            <div>
              <h1>Customers</h1>

              <p>
                {canManageCustomers
                  ? "Manage your customers and their information."
                  : "View customers and their information."}
              </p>
            </div>

            {canManageCustomers && (
              <button
                className="add-customer-button"
                onClick={handleAddCustomer}
              >
                <Plus size={19} />
                Add Customer
              </button>
            )}

          </div>

          {/* Main Layout */}
          <div className="customers-layout">

            <div className="customers-main-content">

              <CustomerStats customers={customers} />

              <div className="customers-directory">

                <CustomerFilters
                  search={search}
                  onSearchChange={handleSearchChange}
                  whatsappFilter={whatsappFilter}
                  onWhatsappChange={handleWhatsappChange}
                  emailFilter={emailFilter}
                  onEmailChange={handleEmailChange}
                  onReset={handleReset}
                />

                <CustomerTable
                  customers={displayedCustomers}
                  startIndex={startIndex}
                  selectedId={selectedCustomer?.id}
                  onView={handleViewCustomer}
                  onEdit={handleEditCustomer}
                  canEdit={canManageCustomers}
                />

                <CustomerPagination
                  currentPage={currentPage}
                  totalCustomers={filteredCustomers.length}
                  pageSize={pageSize}
                  onPageChange={setCurrentPage}
                />

              </div>

            </div>

            {/* Details Pop-up */}
            {selectedCustomer && (
              <DetailsModal onClose={() => setSelectedCustomer(null)}>
                <CustomerDetails
                  customer={selectedCustomer}
                  onClose={() => setSelectedCustomer(null)}
                  onEdit={handleEditCustomer}
                  canEdit={canManageCustomers}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {/* Add and Edit Modal */}
      {canManageCustomers && showForm && (
        <CustomerForm
          mode={formMode}
          customer={editingCustomer}
          onClose={() => setShowForm(false)}
          onSave={handleSaveCustomer}
        />
      )}

    </div>
  );
}

export default Customers;