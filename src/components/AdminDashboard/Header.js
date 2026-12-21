import React, {
  useState,
  useEffect,
  useRef
} from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserRound,
  ShieldCheck,
  Wallet,
  Wrench,
  LogOut
} from "lucide-react";

import { getAdminNotifications } from "../../services/dashboardService";

import { useAuth } from "../../context/AuthContext";

import "../../styles/AdminDashboard/Header.css";

const roleIcons = {
  Admin: ShieldCheck,
  Administrator: ShieldCheck,
  Cashier: Wallet,
  Technician: Wrench
};

// Header component
function Header({
  admin,
  employee,
  onMenuClick,
  search = "",
  onSearchChange,
  placeholder = "Search anything...",
  notifications
}) {

  const navigate = useNavigate();

  const {
    currentEmployee: loggedInEmployee,
    getPath,
    logout
  } = useAuth();

  // Logged-in employee is used by default
  const currentEmployee =
    employee || loggedInEmployee || admin || {};

  const employeeRole =
    currentEmployee.role || "Employee";

  const isAdmin =
    employeeRole === "Admin" ||
    employeeRole === "Administrator";

  // Admin notifications loaded from the server on pages
  // that do not pass their own notifications
  const [adminNotifications, setAdminNotifications] =
    useState([]);

  const loadAdminNotifications =
    isAdmin && notifications === undefined;

  useEffect(() => {
    if (!loadAdminNotifications) return;

    let isMounted = true;

    getAdminNotifications()
      .then((data) => {
        if (isMounted) {
          setAdminNotifications(data);
        }
      })
      .catch((err) => {
        console.log("Unable to load notifications:", err.message);
      });

    return () => {
      isMounted = false;
    };
  }, [loadAdminNotifications]);

  const currentNotifications =
    notifications ?? adminNotifications;

  const RoleIcon =
    roleIcons[employeeRole] || UserRound;

  const searchRef = useRef(null);

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [showProfile, setShowProfile] =
    useState(false);

  // Log out and return to the login page
  const handleLogout = () => {
    setShowProfile(false);
    logout();
    navigate("/login", { replace: true });
  };

  const unread = currentNotifications.filter(
    (notification) => !notification.read
  ).length;

  // Keyboard shortcuts
  useEffect(() => {

    // Handle keyboard shortcuts
    const handleKeyDown = (e) => {

      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }

      if (e.key === "Escape") {
        setShowNotifications(false);
        setShowProfile(false);
      }

    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, []);

  return (
    <header className="admin-header">

      <div className="admin-header-left">

        <button
          type="button"
          className="admin-icon-button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="admin-search">

          <Search size={19} />

          <input
            ref={searchRef}
            type="search"
            placeholder={placeholder}
            value={search}
            aria-label={placeholder}
            onChange={(e) =>
              onSearchChange?.(e.target.value)
            }
          />

          <span>Ctrl + K</span>

        </div>

      </div>

      <div className="admin-header-right">

        {/* Notifications */}

        <div className="admin-dropdown-container">

          <button
            type="button"
            className="admin-icon-button admin-notification-button"
            onClick={() => {
              setShowNotifications(
                (previous) => !previous
              );

              setShowProfile(false);
            }}
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >

            <Bell size={21} />

            {unread > 0 && (
              <span className="admin-notification-count">
                {unread}
              </span>
            )}

          </button>

          {showNotifications && (

            <div className="admin-dropdown">

              <h4>Notifications</h4>

              {currentNotifications.map(
                (notification) => (

                  <p key={notification.id}>
                    {notification.message}
                  </p>

                )
              )}

              {currentNotifications.length === 0 && (
                <p>No notifications available.</p>
              )}

            </div>

          )}

        </div>

        <div className="admin-header-divider" />

        {/* Employee Profile */}

        <div className="admin-dropdown-container">

          <button
            type="button"
            className="admin-profile"
            onClick={() => {

              setShowProfile(
                (previous) => !previous
              );

              setShowNotifications(false);

            }}
            aria-expanded={showProfile}
          >

            <div className="admin-avatar">
              <UserRound size={23} />
            </div>

            <div className="admin-profile-info">

              <strong>
                {currentEmployee.name || "Employee"}
              </strong>

              <span>{employeeRole}</span>

            </div>

            <ChevronDown size={17} />

          </button>

          {showProfile && (

            <div className="admin-dropdown admin-profile-dropdown">

              <h4>
                {currentEmployee.name || "Employee"}
              </h4>

              <p>
                {currentEmployee.email || "—"}
              </p>

              <p>

                <RoleIcon size={15} />

                {employeeRole}

              </p>

              {loggedInEmployee && (
                <>
                  <Link
                    to={getPath("account")}
                    className="admin-dropdown-action"
                    onClick={() => setShowProfile(false)}
                  >
                    <UserRound size={15} />
                    My Account
                  </Link>

                  <button
                    type="button"
                    className="admin-dropdown-action logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </>
              )}

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Header;