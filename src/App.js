import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Customers from "./pages/Customers";
import Devices from "./pages/Devices";
import Repairs from "./pages/Repairs";
import Employees from "./pages/Employees";
import Inventory from "./pages/Inventory";
import Billing from "./pages/Billing";
import Settings from "./pages/Settings";
import CashierDashboard from "./pages/CashierDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/admin/customers" element={<Customers role="Admin" />} />

        <Route path="/admin/devices" element={<Devices role="Admin" />} />

        <Route path="/admin/repairs" element={<Repairs role="Admin" />} />

        <Route path="/admin/employees" element={<Employees />} />

        <Route path="/admin/inventory" element={<Inventory />} />

        <Route path="/admin/billing" element={<Billing role="Admin" />} />

        <Route path="/admin/settings" element={<Settings />} />

        <Route path="/cashier" element={<CashierDashboard  />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;