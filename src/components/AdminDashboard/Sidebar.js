import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  Wrench,
  Settings,
  LayoutDashboard,
  Users,
  Smartphone,
  UserRound,
  ShoppingCart,
  CreditCard,
  ReceiptText,
  ChartNoAxesColumn,
  Bell,
  ClipboardList,
  LogOut,
  X,
  Package,
  History
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import "../../styles/AdminDashboard/Sidebar.css";

const iconMap = {
  LayoutDashboard,
  Users,
  Smartphone,
  Wrench,
  UserRound,
  ShoppingCart,
  CreditCard,
  ReceiptText,
  ChartNoAxesColumn,
  Bell,
  ClipboardList,
  Settings,
  Package,
  History
};

// Sidebar component
function Sidebar({
  navigation,
  open,
  closeSidebar
}) {

  const navigate = useNavigate();

  const {
    navigation: roleNavigation,
    logout
  } = useAuth();

  // Navigation adapts to the logged-in employee's role
  const currentNavigation = navigation || roleNavigation;

  // Log out and return to the login page
  const handleLogout = () => {
    closeSidebar?.();
    logout();
    navigate("/login", { replace: true });
  };

  const dashboardPaths = [
    "/admin",
    "/cashier",
    "/technician"
  ];

  return (
    <>
      {open && (
        <div
          className="admin-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`admin-sidebar ${open ? "open" : ""}`}
      >

        <div className="admin-sidebar-brand">

          <div className="admin-brand-icon">
            <Wrench size={28} />
          </div>

          <div>
            <h2><span>Fix</span>Tech</h2>
            <p>Repair & Support</p>
          </div>

          <button
            type="button"
            className="admin-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

        </div>

        <nav className="admin-sidebar-nav">

          {currentNavigation.map((item) => {

            const Icon = iconMap[item.icon] || Settings;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={dashboardPaths.includes(item.path)}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
              >

                <Icon size={19} />

                <span>{item.label}</span>

              </NavLink>
            );

          })}

        </nav>

        <div className="admin-sidebar-bottom">

          <button
            type="button"
            className="admin-nav-link admin-logout-button"
            onClick={handleLogout}
          >

            <LogOut size={19} />

            <span>Logout</span>

          </button>

          <p>Smart Repair Management System</p>

          <small>v1.0.0</small>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;