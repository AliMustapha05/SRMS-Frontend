import React, { useState } from "react";

import {
  Plus,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import InventoryStats from "../components/InventoryPage/InventoryStats";
import InventoryFilters from "../components/InventoryPage/InventoryFilters";
import InventoryTable from "../components/InventoryPage/InventoryTable";
import InventoryDetails from "../components/InventoryPage/InventoryDetails";
import InventoryForm from "../components/InventoryPage/InventoryForm";
import RestockForm from "../components/InventoryPage/RestockForm";
import InventoryPagination from "../components/InventoryPage/InventoryPagination";

import {
  adminInfo,
  dashboardNavigation
} from "../data/adminDashboardData";

import {
  inventoryData,
  getStockStatus
} from "../data/inventoryData";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/InventoryPage/Inventory.css";

function Inventory() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  const [status, setStatus] = useState("all");

  const [selectedId, setSelectedId] = useState(
    inventoryData[0]?.id || null
  );

  const [formOpen, setFormOpen] = useState(false);

  const [editingPart, setEditingPart] = useState(null);

  const [restockingPart, setRestockingPart] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Selected inventory part
  const selectedPart = inventoryData.find(
    (part) => part.id === selectedId
  );

  // Search and filter
  const filteredParts = inventoryData.filter((part) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      part.id,
      part.name,
      part.category,
      part.compatibility,
      part.supplier
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(searchValue)
    );

    const matchesCategory =
      category === "all" ||
      part.category === category;

    const matchesStatus =
      status === "all" ||
      getStockStatus(part) === status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    );

  });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredParts.length / pageSize)
  );

  const safePage = Math.min(
    currentPage,
    totalPages
  );

  const displayedParts = filteredParts.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  // Search
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Category filter
  const handleCategoryChange = (value) => {
    setCategory(value);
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
    setCategory("all");
    setStatus("all");
    setCurrentPage(1);
  };

  // View part
  const handleView = (part) => {
    setSelectedId(part.id);
  };

  // Add part form
  const handleAdd = () => {
    setEditingPart(null);
    setFormOpen(true);
  };

  // Edit part form
  const handleEdit = (part) => {
    setEditingPart(part);
    setFormOpen(true);
  };

  // Close add/edit form
  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingPart(null);
  };

  // Open restock form
  const handleRestock = (part) => {
    setRestockingPart(part);
  };

  return (
    <div className="admin-dashboard">

      <Sidebar
        navigation={dashboardNavigation}
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <div className="admin-main">

        <Header
          admin={adminInfo}
          onMenuClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          search={search}
          onSearchChange={handleSearchChange}
          placeholder="Search inventory..."
        />

        <main className="inventory-page">

          <div className="inventory-breadcrumb">

            <Link to="/admin">Dashboard</Link>

            <ChevronRight size={15} />

            <span>Inventory</span>

          </div>

          <div className="inventory-page-heading">

            <div>

              <h1>Inventory</h1>

              <p>
                Manage spare parts, stock levels,
                and inventory information.
              </p>

            </div>

            <button
              className="inventory-add-button"
              onClick={handleAdd}
            >
              <Plus size={19} />
              Add Part
            </button>

          </div>

          <InventoryStats parts={inventoryData} />

          <div className={`inventory-layout ${
            selectedPart ? "with-details" : ""
          }`}>

            <div className="inventory-main-content">

              <div className="inventory-table-panel">

                <InventoryFilters
                  search={search}
                  onSearchChange={handleSearchChange}
                  category={category}
                  onCategoryChange={handleCategoryChange}
                  status={status}
                  onStatusChange={handleStatusChange}
                  onReset={handleReset}
                />

                <InventoryTable
                  parts={displayedParts}
                  selectedId={selectedId}
                  onView={handleView}
                  onEdit={handleEdit}
                  onRestock={handleRestock}
                />

                <InventoryPagination
                  currentPage={safePage}
                  totalItems={filteredParts.length}
                  pageSize={pageSize}
                  onPageChange={setCurrentPage}
                />

              </div>

            </div>

            {selectedPart && (

              <InventoryDetails
                part={selectedPart}
                onClose={() => setSelectedId(null)}
                onEdit={handleEdit}
                onRestock={handleRestock}
              />

            )}

          </div>

        </main>

      </div>

      {formOpen && (

        <InventoryForm
          part={editingPart}
          onClose={handleCloseForm}
        />

      )}

      {restockingPart && (

        <RestockForm
          part={restockingPart}
          onClose={() => setRestockingPart(null)}
        />

      )}

    </div>
  );
}

export default Inventory;