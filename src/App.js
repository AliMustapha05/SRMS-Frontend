import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import Employees from "./pages/Employees";
import Settings from "./pages/Settings";
import Technicians from "./pages/Technicians";

// Cashier pages
import CashierDashboard from "./pages/CashierDashboard";

// Technician pages
import TechnicianDashboard from "./pages/TechnicianDashboard";
import MyRepairs from "./pages/MyRepairs";
import RepairHistory from "./pages/RepairHistory";

// Shared pages
import Customers from "./pages/Customers";
import Devices from "./pages/Devices";
import Repairs from "./pages/Repairs";
import Inventory from "./pages/Inventory";
import Billing from "./pages/Billing";
import MyAccount from "./pages/MyAccount";

import "./App.css";

// Wrap a page with role and permission protection
const protect = (role, page, element) => (
  <ProtectedRoute roles={[role]} page={page}>
    {element}
  </ProtectedRoute>
);

// App routes
function App() {
  return (
    <AuthProvider>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          {/* Admin */}

          <Route
            path="/admin"
            element={protect("Admin", "adminDashboard", <AdminDashboard />)}
          />

          <Route
            path="/admin/customers"
            element={protect("Admin", "customers", <Customers role="Admin" />)}
          />

          <Route
            path="/admin/devices"
            element={protect("Admin", "devices", <Devices role="Admin" />)}
          />

          <Route
            path="/admin/repairs"
            element={protect("Admin", "repairs", <Repairs role="Admin" />)}
          />

          <Route
            path="/admin/inventory"
            element={protect("Admin", "inventory", <Inventory role="Admin" />)}
          />

          <Route
            path="/admin/billing"
            element={protect("Admin", "billing", <Billing role="Admin" />)}
          />

          <Route
            path="/admin/employees"
            element={protect("Admin", "employees", <Employees />)}
          />

          <Route
            path="/admin/technicians"
            element={protect("Admin", "employees", <Technicians />)}
          />

          <Route
            path="/admin/settings"
            element={protect("Admin", "settings", <Settings />)}
          />

          <Route
            path="/admin/account"
            element={protect("Admin", "account", <MyAccount />)}
          />

          {/* Cashier */}

          <Route
            path="/cashier"
            element={protect("Cashier", "cashierDashboard", <CashierDashboard />)}
          />

          <Route
            path="/cashier/customers"
            element={protect("Cashier", "customers", <Customers role="Cashier" />)}
          />

          <Route
            path="/cashier/devices"
            element={protect("Cashier", "devices", <Devices role="Cashier" />)}
          />

          <Route
            path="/cashier/repairs"
            element={protect("Cashier", "repairs", <Repairs role="Cashier" />)}
          />

          <Route
            path="/cashier/inventory"
            element={protect("Cashier", "inventory", <Inventory role="Cashier" />)}
          />

          <Route
            path="/cashier/billing"
            element={protect("Cashier", "billing", <Billing role="Cashier" />)}
          />

          <Route
            path="/cashier/account"
            element={protect("Cashier", "account", <MyAccount />)}
          />

          {/* Technician */}

          <Route
            path="/technician"
            element={protect("Technician", "technicianDashboard", <TechnicianDashboard />)}
          />

          <Route
            path="/technician/repairs"
            element={protect("Technician", "myRepairs", <MyRepairs />)}
          />

          <Route
            path="/technician/inventory"
            element={protect("Technician", "inventory", <Inventory role="Technician" />)}
          />

          <Route
            path="/technician/history"
            element={protect("Technician", "repairHistory", <RepairHistory />)}
          />

          <Route
            path="/technician/account"
            element={protect("Technician", "account", <MyAccount />)}
          />

          {/* Unknown routes */}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
