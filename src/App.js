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

        <Route path="/admin/customers" element={<Customers />} />

        <Route path="/admin/devices" element={<Devices />} />

        <Route path="/admin/repairs" element={<Repairs />} />

        <Route path="/admin/employees" element={<Employees />} />

        <Route path="/admin/inventory" element={<Inventory />} />

        <Route path="/admin/billing" element={<Billing />} />

        <Route path="/admin/settings" element={<Settings />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;