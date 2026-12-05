import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Customers from "./pages/Customers";
import Devices from "./pages/Devices";
import Repairs from "./pages/Repairs";
import Technicians from "./pages/Technicians";
import Inventory from "./pages/Inventory";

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

        <Route path="/admin/technicians" element={<Technicians />} />

        <Route path="/admin/inventory" element={<Inventory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;