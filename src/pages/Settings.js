import React, { useState } from "react";

import {
  ChevronRight,
  Save,
  RotateCcw,
  CheckCircle2
} from "lucide-react";

import { Link } from "react-router-dom";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import SettingsNavigation from "../components/SettingsPage/SettingsNavigation";
import GeneralSettings from "../components/SettingsPage/GeneralSettings";
import BillingSettings from "../components/SettingsPage/BillingSettings";
import NotificationSettings from "../components/SettingsPage/NotificationSettings";
import RepairSettings from "../components/SettingsPage/RepairSettings";
import SecuritySettings from "../components/SettingsPage/SecuritySettings";

import { useAuth } from "../context/AuthContext";

import {
  settingsData,
  settingsNavigation
} from "../data/settingsData";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/SettingsPage/Settings.css";

// Settings page
function Settings() {

  // Logged-in employee
  const {
    currentEmployee,
    navigation,
    dashboardPath
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [search, setSearch] = useState("");

  const [activeTab, setActiveTab] =
    useState("general");

  const [savedSettings, setSavedSettings] =
    useState(settingsData);

  const [settings, setSettings] =
    useState(settingsData);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isDirty =
    activeTab !== "security" &&
    JSON.stringify(settings[activeTab]) !==
      JSON.stringify(savedSettings[activeTab]);

  // Update a specific setting
  const handleChange = (field, value) => {

    setSettings((previous) => ({
      ...previous,

      [activeTab]: {
        ...previous[activeTab],
        [field]: value
      }
    }));

    setMessage("");
    setError("");
  };

  // Change settings section
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setMessage("");
    setError("");
  };

  // Search settings sections
  const handleSearchChange = (value) => {
    setSearch(value);

    const searchValue = value.trim().toLowerCase();

    if (!searchValue) return;

    const matchedTab = settingsNavigation.find(
      (item) =>
        `${item.label} ${item.description}`
          .toLowerCase()
          .includes(searchValue)
    );

    if (matchedTab) {
      handleTabChange(matchedTab.id);
    }
  };

  // Save settings locally
  const handleSave = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (activeTab === "general") {

      const general = settings.general;

      if (
        !general.businessName.trim() ||
        !general.email.trim() ||
        !general.phone.trim() ||
        !general.address.trim()
      ) {
        setError(
          "Please complete all required business fields."
        );
        return;
      }

      if (
        general.closingTime <= general.openingTime
      ) {
        setError(
          "Closing time must be after opening time."
        );
        return;
      }
    }

    if (activeTab === "billing") {

      const billing = settings.billing;

      if (
        !billing.invoicePrefix.trim() ||
        !billing.paymentPrefix.trim()
      ) {
        setError("Prefixes cannot be empty.");
        return;
      }

      const hasPaymentMethod = Object.values(
        billing.paymentMethods
      ).some(Boolean);

      if (!hasPaymentMethod) {
        setError(
          "At least one payment method must be enabled."
        );
        return;
      }
    }

    if (activeTab === "repairs") {

      const repairs = settings.repairs;

      if (!repairs.ticketPrefix.trim()) {
        setError("Repair ticket prefix is required.");
        return;
      }

      if (
        !Number.isInteger(repairs.defaultCapacity) ||
        repairs.defaultCapacity < 1
      ) {
        setError(
          "Technician capacity must be a positive integer."
        );
        return;
      }
    }

    setSavedSettings((previous) => ({
      ...previous,

      [activeTab]: settings[activeTab]
    }));

    setMessage(
      "Settings saved for this page session."
    );
  };

  // Discard unsaved changes
  const handleReset = () => {

    setSettings((previous) => ({
      ...previous,

      [activeTab]: savedSettings[activeTab]
    }));

    setMessage("");
    setError("");
  };

  // Render active settings section
  const renderSettings = () => {

    switch (activeTab) {

      case "general":
        return (
          <GeneralSettings
            data={settings.general}
            onChange={handleChange}
          />
        );

      case "billing":
        return (
          <BillingSettings
            data={settings.billing}
            onChange={handleChange}
          />
        );

      case "notifications":
        return (
          <NotificationSettings
            data={settings.notifications}
            onChange={handleChange}
          />
        );

      case "repairs":
        return (
          <RepairSettings
            data={settings.repairs}
            onChange={handleChange}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="admin-dashboard">

      <Sidebar
        navigation={navigation}
        open={sidebarOpen}
        closeSidebar={() =>
          setSidebarOpen(false)
        }
      />

      <div className="admin-main">

        <Header
          employee={currentEmployee}
          onMenuClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          search={search}
          onSearchChange={handleSearchChange}
          placeholder="Search settings..."
        />

        <main className="settings-page">

          {/* Breadcrumb */}

          <div className="settings-breadcrumb">

            <Link to={dashboardPath}>
              Dashboard
            </Link>

            <ChevronRight size={15} />

            <span>Settings</span>

          </div>

          {/* Page Heading */}

          <div className="settings-page-heading">

            <h1>Settings</h1>

            <p>
              Manage your business information,
              system configuration and preferences.
            </p>

          </div>

          {/* Settings Layout */}

          <div className="settings-layout">

            <SettingsNavigation
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />

            <div className="settings-content-panel">

              {activeTab === "security" ? (

                <SecuritySettings />

              ) : (

                <form onSubmit={handleSave}>

                  {renderSettings()}

                  {error && (
                    <div
                      className="settings-error-message"
                      role="alert"
                    >
                      {error}
                    </div>
                  )}

                  {message && (
                    <div
                      className="settings-success-message"
                      role="status"
                    >
                      <CheckCircle2 size={18} />

                      {message}
                    </div>
                  )}

                  <div className="settings-panel-footer">

                    {isDirty && (
                      <span className="settings-unsaved">
                        Unsaved changes
                      </span>
                    )}

                    <button
                      type="button"
                      className="settings-secondary-button"
                      onClick={handleReset}
                      disabled={!isDirty}
                    >
                      <RotateCcw size={17} />
                      Discard Changes
                    </button>

                    <button
                      type="submit"
                      className="settings-primary-button"
                      disabled={!isDirty}
                    >
                      <Save size={17} />
                      Save Changes
                    </button>

                  </div>

                </form>

              )}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Settings;