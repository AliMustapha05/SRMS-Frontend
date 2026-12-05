
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  replace
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Customers from "./pages/Customers" ;
import Devices from "./pages/Devices";
import Repairs from "./pages/Repairs";
import Technicians from "./pages/Technicians";


import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/customers" element={<Customers />} />
        <Route path="/customer" element={<Navigate to="/admin/customers" replace />} />
        <Route path="/admin/devices" element={<Devices />} />
        <Route path="/devices" element={<Navigate to="/admin/device" replace />} />
        <Route path="/admin/repairs" element={<Repairs />} />
        <Route path="/repairs" element={<Navigate to="/admin/repairs" replace />} />
        <Route path="/admin/technicians" element={<Technicians />} />
        <Route path="/technician" element={<Navigate to="/admin/technicians" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
