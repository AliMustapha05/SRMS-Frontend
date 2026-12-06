import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Shared Layout Components
import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

// Account Components
import AccountInformation from "../components/AccountPage/AccountInformation";
import ChangePassword from "../components/AccountPage/ChangePassword";

import { useAuth } from "../context/AuthContext";

// CSS
import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/AccountPage/MyAccount.css";

// Shared My Account page for Admin, Cashier and Technician
function MyAccount() {

  const {
    currentEmployee,
    navigation,
    dashboardPath,
    updateAccount,
    changePassword
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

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
        />

        <main className="account-page">

          {/* Breadcrumb */}
          <div className="account-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>My Account</span>
          </div>

          {/* Page Heading */}
          <div className="account-page-heading">
            <h1>My Account</h1>

            <p>
              View your employee information and manage your
              password.
            </p>
          </div>

          <div className="account-layout">

            <AccountInformation
              employee={currentEmployee}
              onSave={updateAccount}
            />

            <ChangePassword
              onChangePassword={changePassword}
            />

          </div>

        </main>

      </div>

    </div>
  );
}

export default MyAccount;
