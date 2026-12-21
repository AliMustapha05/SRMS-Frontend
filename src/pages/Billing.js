import React, { useState } from "react";

import {
  Plus,
  ChevronRight,
  FileText,
  Wallet
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

import Sidebar from "../components/AdminDashboard/Sidebar";
import Header from "../components/AdminDashboard/Header";

import BillingStats from "../components/BillingPage/BillingStats";
import BillingFilters from "../components/BillingPage/BillingFilters";
import InvoiceTable from "../components/BillingPage/InvoiceTable";
import PaymentTable from "../components/BillingPage/PaymentTable";
import InvoiceDetails from "../components/BillingPage/InvoiceDetails";
import DetailsModal from "../components/Shared/DetailsModal";
import InvoiceForm from "../components/BillingPage/InvoiceForm";
import PaymentForm from "../components/BillingPage/PaymentForm";

import { useAuth } from "../context/AuthContext";

import {
  invoicesData,
  paymentsData,
  getInvoiceStatus
} from "../data/billingData";

import { hasPermission } from "../data/permissionsData";

import "../styles/AdminDashboard/AdminDashboard.css";
import "../styles/BillingPage/Billing.css";

// Billing page
function Billing({
  role = "Admin"
}) {

  // Logged-in employee
  const {
    currentEmployee: employee,
    navigation,
    dashboardPath
  } = useAuth();

  // Permissions
  const canManageBilling = hasPermission(
    role,
    "manageBilling"
  );

  const canPrintInvoices = hasPermission(
    role,
    "printInvoices"
  );

  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [invoices, setInvoices] = useState(invoicesData);
  const [payments, setPayments] = useState(paymentsData);

  const [activeTab, setActiveTab] = useState("invoices");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [selectedId, setSelectedId] = useState(
    null
  );

  // Opened directly from the cashier quick actions
  const [invoiceFormOpen, setInvoiceFormOpen] = useState(
    canManageBilling && location.state?.action === "add"
  );

  const [paymentInvoiceId, setPaymentInvoiceId] =
    useState(null);

  const selectedInvoice = invoices.find(
    (invoice) => invoice.id === selectedId
  );

  const paymentInvoice = invoices.find(
    (invoice) => invoice.id === paymentInvoiceId
  );

  const searchValue = search.trim().toLowerCase();

  const filteredInvoices = invoices.filter((invoice) => {

    const matchesSearch = [
      invoice.id,
      invoice.repairId,
      invoice.customerName,
      invoice.deviceName
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchValue)
    );

    const matchesFilter =
      filter === "all" ||
      getInvoiceStatus(invoice, payments) === filter;

    return matchesSearch && matchesFilter;
  });

  const filteredPayments = payments.filter((payment) => {

    const invoice = invoices.find(
      (item) => item.id === payment.invoiceId
    );

    const matchesSearch = [
      payment.id,
      payment.invoiceId,
      payment.method,
      payment.receivedBy,
      invoice?.customerName || ""
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchValue)
    );

    const matchesFilter =
      filter === "all" || payment.method === filter;

    return matchesSearch && matchesFilter;
  });

  // Clear search and filters
  const handleReset = () => {
    setSearch("");
    setFilter("all");
  };

  // Switch tabs and reset the page
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    handleReset();
  };

  // Show the selected record in the details panel
  const handleView = (invoiceId) => {
    setSelectedId(invoiceId);
  };

  // Open invoice form
  const handleNewInvoice = () => {
    if (!canManageBilling) return;

    setInvoiceFormOpen(true);
  };

  // Open payment form
  const handlePayment = (invoice) => {
    if (!canManageBilling) return;

    setPaymentInvoiceId(invoice.id);
  };

  // Generate the next id with the given prefix
  const generateId = (prefix, records) => {

    const maxId = records.reduce((maximum, record) => {

      const number = Number(record.id.split("-").pop());

      return Math.max(maximum, number || 0);

    }, 0);

    return `${prefix}-${String(maxId + 1).padStart(3, "0")}`;
  };

  // Handle save invoice
  const handleSaveInvoice = (formData) => {
    if (!canManageBilling) return;

    const newInvoice = {
      ...formData,
      id: generateId("INV", invoices),
      createdAt: new Date().toISOString(),
      createdBy: employee.name
    };

    setInvoices((previous) => [
      newInvoice,
      ...previous
    ]);

    setSelectedId(newInvoice.id);
    setInvoiceFormOpen(false);
    handleTabChange("invoices");
  };

  // Handle save payment
  const handleSavePayment = (formData) => {
    if (!canManageBilling) return;

    const newPayment = {
      ...formData,
      id: generateId("PAY", payments),
      date: new Date().toISOString(),
      receivedBy: employee.name
    };

    setPayments((previous) => [
      newPayment,
      ...previous
    ]);

    setSelectedId(formData.invoiceId);
    setPaymentInvoiceId(null);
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
          employee={employee}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          search={search}
          onSearchChange={setSearch}
          placeholder="Search billing..."
        />

        <main className="billing-page">

          <div className="billing-breadcrumb">
            <Link to={dashboardPath}>Dashboard</Link>
            <ChevronRight size={15} />
            <span>Billing</span>
          </div>

          <div className="billing-page-heading">

            <div>
              <h1>Invoices & Payments</h1>

              <p>
                {canManageBilling
                  ? "Manage repair invoices and customer payments."
                  : "View repair invoices and monitor customer payments."}
              </p>
            </div>

            {canManageBilling && (
              <button
                className="billing-primary-button"
                onClick={handleNewInvoice}
              >
                <Plus size={19} />
                New Invoice
              </button>
            )}

          </div>

          <BillingStats
            invoices={invoices}
            payments={payments}
          />

          <div
            className="billing-layout"
          >

            <section className="billing-main-panel">

              <div className="billing-tabs">

                <button
                  className={
                    activeTab === "invoices" ? "active" : ""
                  }
                  onClick={() => handleTabChange("invoices")}
                >
                  <FileText size={18} />
                  Invoices

                  <span>{invoices.length}</span>
                </button>

                <button
                  className={
                    activeTab === "payments" ? "active" : ""
                  }
                  onClick={() => handleTabChange("payments")}
                >
                  <Wallet size={18} />
                  Payment History

                  <span>{payments.length}</span>
                </button>

              </div>

              <BillingFilters
                activeTab={activeTab}
                search={search}
                onSearchChange={setSearch}
                filter={filter}
                onFilterChange={setFilter}
                onReset={handleReset}
              />

              {activeTab === "invoices" ? (

                <InvoiceTable
                  invoices={filteredInvoices}
                  payments={payments}
                  selectedId={selectedId}
                  onView={handleView}
                  onPayment={handlePayment}
                  canManageBilling={canManageBilling}
                />

              ) : (

                <PaymentTable
                  payments={filteredPayments}
                  invoices={invoices}
                  onView={handleView}
                />

              )}

              <div className="billing-table-footer">
                Showing{" "}
                {activeTab === "invoices"
                  ? filteredInvoices.length
                  : filteredPayments.length}{" "}
                of{" "}
                {activeTab === "invoices"
                  ? invoices.length
                  : payments.length}{" "}
                records
              </div>

            </section>

            {selectedInvoice && (
              <DetailsModal onClose={() => setSelectedId(null)}>
                <InvoiceDetails
                  invoice={selectedInvoice}
                  payments={payments}
                  onClose={() => setSelectedId(null)}
                  onPayment={handlePayment}
                  canManageBilling={canManageBilling}
                  canPrint={canPrintInvoices}
                />
              </DetailsModal>
            )}

          </div>

        </main>

      </div>

      {canManageBilling && invoiceFormOpen && (
        <InvoiceForm
          invoices={invoices}
          onClose={() => setInvoiceFormOpen(false)}
          onSave={handleSaveInvoice}
        />
      )}

      {canManageBilling && paymentInvoice && (
        <PaymentForm
          key={paymentInvoice.id}
          invoice={paymentInvoice}
          payments={payments}
          onClose={() => setPaymentInvoiceId(null)}
          onSave={handleSavePayment}
        />
      )}

    </div>
  );
}

export default Billing;