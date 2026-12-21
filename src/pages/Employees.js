import React, { useState } from "react";

import {
  Plus,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import EmployeeStats from "../components/EmployeesPage/EmployeeStats";
import EmployeeFilters from "../components/EmployeesPage/EmployeeFilters";
import EmployeeTable from "../components/EmployeesPage/EmployeeTable";
import EmployeeDetails from "../components/EmployeesPage/EmployeeDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import EmployeeForm from "../components/EmployeesPage/EmployeeForm";

import TechnicianPagination from "../components/TechniciansPage/TechnicianPagination";

import { useAuth } from "../context/AuthContext";

import {
  employeesData
} from "../data/employeesData";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/EmployeesPage/Employees.css";

// Employees page
function Employees() {

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [employees, setEmployees] =
    useState(employeesData);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const [selectedId, setSelectedId] = useState(
    null
  );

  const [formOpen, setFormOpen] = useState(false);

  const [editingEmployee, setEditingEmployee] =
    useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  const selectedEmployee = employees.find(
    (employee) => employee.id === selectedId
  );

  const filteredEmployees = employees.filter(
    (employee) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch = [
        employee.id,
        employee.name,
        employee.email,
        employee.phone,
        employee.role,
        employee.specialization
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(searchValue)
      );

      const matchesRole =
        role === "all" || employee.role === role;

      let matchesStatus = true;

      if (status === "active") {
        matchesStatus = employee.active;
      } else if (status === "inactive") {
        matchesStatus = !employee.active;
      } else if (status !== "all") {
        matchesStatus = employee.status === status;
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
    Math.ceil(filteredEmployees.length / pageSize)
  );

  const safePage = Math.min(
    currentPage,
    totalPages
  );

  const displayedEmployees = filteredEmployees.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  // Handle search change
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Handle role change
  const handleRoleChange = (value) => {
    setRole(value);
    setCurrentPage(1);
  };

  // Handle status change
  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  // Clear search and filters
  const handleReset = () => {
    setSearch("");
    setRole("all");
    setStatus("all");
    setCurrentPage(1);
  };

  // Open the add form
  const handleAdd = () => {
    setEditingEmployee(null);
    setFormOpen(true);
  };

  // Open the edit form
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormOpen(true);
  };

  // Close the add/edit form
  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingEmployee(null);
  };

  // Show the selected record in the details panel
  const handleView = (employee) => {
    setSelectedId(employee.id);
  };

  // Activate or deactivate an employee
  const handleToggleActive = (id) => {
    if (id === "EMP-001") return;

    setEmployees((previous) =>
      previous.map((employee) => {
        if (employee.id !== id) {
          return employee;
        }

        const active = !employee.active;

        return {
          ...employee,
          active,
          status: "Offline"
        };
      })
    );
  };

  // Generate employee id
  const generateEmployeeId = (employeeRole) => {
    const prefix =
      employeeRole === "Technician"
        ? "TECH"
        : "EMP";

    const maximumId = employees
      .filter((employee) =>
        employee.id.startsWith(`${prefix}-`)
      )
      .reduce((maximum, employee) => {
        const number = Number(
          employee.id.split("-").pop()
        );

        return Math.max(maximum, number || 0);
      }, 0);

    return `${prefix}-${String(
      maximumId + 1
    ).padStart(3, "0")}`;
  };

  // Handle save employee
  const handleSaveEmployee = (formData) => {
    if (editingEmployee) {
      const updatedEmployee = {
        ...editingEmployee,
        ...formData,

        role: editingEmployee.role,

        active:
          editingEmployee.id === "EMP-001"
            ? true
            : formData.active,

        status: formData.active
          ? editingEmployee.status
          : "Offline"
      };

      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingEmployee.id
            ? updatedEmployee
            : employee
        )
      );

      setSelectedId(updatedEmployee.id);
    } else {
      const newEmployee = {
        ...formData,
        id: generateEmployeeId(formData.role),
        status: "Offline"
      };

      setEmployees((previous) => [
        newEmployee,
        ...previous
      ]);

      setSelectedId(newEmployee.id);
      handleReset();
    }

    handleCloseForm();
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
          placeholder="Search employees..."
        />

        <main className="employees-page">

          <div className="employee-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>

            <ChevronRight size={15} />

            <span>Employees</span>
          </div>

          <div className="employee-page-heading">
            <div>
              <h1>Employees</h1>

              <p>
                Manage employee accounts, roles and
                technician workloads.
              </p>
            </div>

            <button
              className="employee-primary-button"
              onClick={handleAdd}
            >
              <Plus size={19} />
              Add Employee
            </button>
          </div>

          <EmployeeStats employees={employees} />

          <div
            className="employees-layout"
          >
            <div className="employee-main-panel">

              <div className="employee-role-tabs">
                {[
                  { label: "All Employees", value: "all" },
                  {
                    label: "Technicians",
                    value: "Technician"
                  },
                  {
                    label: "Cashiers",
                    value: "Cashier"
                  },
                  {
                    label: "Admins",
                    value: "Admin"
                  }
                ].map((tab) => (
                  <button
                    key={tab.value}
                    className={
                      role === tab.value ? "active" : ""
                    }
                    onClick={() =>
                      handleRoleChange(tab.value)
                    }
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <EmployeeFilters
                search={search}
                setSearch={handleSearchChange}
                role={role}
                setRole={handleRoleChange}
                status={status}
                setStatus={handleStatusChange}
                onReset={handleReset}
              />

              <EmployeeTable
                employees={displayedEmployees}
                selectedId={selectedId}
                onView={handleView}
                onEdit={handleEdit}
                onToggleActive={handleToggleActive}
              />

              <TechnicianPagination
                currentPage={safePage}
                totalItems={filteredEmployees.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </div>

            {selectedEmployee && (
              <DetailsModal onClose={() => setSelectedId(null)}>
                <EmployeeDetails
                  employee={selectedEmployee}
                  onClose={() => setSelectedId(null)}
                  onEdit={handleEdit}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {formOpen && (
        <EmployeeForm
          employee={editingEmployee}
          employees={employees}
          onClose={handleCloseForm}
          onSave={handleSaveEmployee}
        />
      )}

    </div>
  );
}

export default Employees;