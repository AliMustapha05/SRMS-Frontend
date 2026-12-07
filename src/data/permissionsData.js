// Centralized role permissions
// Frontend demonstration only. Server-side authorization
// will be implemented during the backend phase.

export const permissions = {
  Admin: {
    // Dashboards
    viewAdminDashboard: true,
    viewCashierDashboard: false,
    viewTechnicianDashboard: false,

    // Customers
    viewCustomers: true,
    manageCustomers: false,

    // Devices
    viewDevices: true,
    manageDevices: false,
    viewAssignedDevices: false,

    // Repairs
    viewRepairs: true,
    createRepairs: false,
    editRepairs: false,
    assignTechnicians: false,
    updateRepairs: false,
    viewAssignedRepairs: false,
    recordDiagnosis: false,
    viewRepairHistory: false,
    viewAISuggestions: true,

    // Inventory
    viewInventory: true,
    manageInventory: true,
    useParts: false,

    // Billing
    viewBilling: true,
    manageBilling: false,
    printInvoices: true,

    // Administration
    manageEmployees: true,
    manageSettings: true,

    // Account
    manageAccount: true
  },

  Cashier: {
    // Dashboards
    viewAdminDashboard: false,
    viewCashierDashboard: true,
    viewTechnicianDashboard: false,

    // Customers
    viewCustomers: true,
    manageCustomers: true,

    // Devices
    viewDevices: true,
    manageDevices: true,
    viewAssignedDevices: false,

    // Repairs
    viewRepairs: true,
    createRepairs: true,
    editRepairs: true,
    assignTechnicians: true,
    updateRepairs: false,
    viewAssignedRepairs: false,
    recordDiagnosis: false,
    viewRepairHistory: false,
    viewAISuggestions: false,

    // Inventory
    viewInventory: true,
    manageInventory: false,
    useParts: false,

    // Billing
    viewBilling: true,
    manageBilling: true,
    printInvoices: true,

    // Administration
    manageEmployees: false,
    manageSettings: false,

    // Account
    manageAccount: true
  },

  Technician: {
    // Dashboards
    viewAdminDashboard: false,
    viewCashierDashboard: false,
    viewTechnicianDashboard: true,

    // Customers
    viewCustomers: false,
    manageCustomers: false,

    // Devices - only devices linked to assigned repairs
    viewDevices: false,
    manageDevices: false,
    viewAssignedDevices: true,

    // Repairs
    viewRepairs: false,
    createRepairs: false,
    editRepairs: false,
    assignTechnicians: false,
    updateRepairs: true,
    viewAssignedRepairs: true,
    recordDiagnosis: true,
    viewRepairHistory: true,
    viewAISuggestions: true,

    // Inventory
    viewInventory: true,
    manageInventory: false,
    useParts: true,

    // Billing
    viewBilling: false,
    manageBilling: false,
    printInvoices: false,

    // Administration
    manageEmployees: false,
    manageSettings: false,

    // Account
    manageAccount: true
  }
};

// Permission required to open every page
export const pagePermissions = {
  adminDashboard: "viewAdminDashboard",
  cashierDashboard: "viewCashierDashboard",
  technicianDashboard: "viewTechnicianDashboard",
  customers: "viewCustomers",
  devices: "viewDevices",
  repairs: "viewRepairs",
  myRepairs: "viewAssignedRepairs",
  repairHistory: "viewRepairHistory",
  inventory: "viewInventory",
  billing: "viewBilling",
  employees: "manageEmployees",
  settings: "manageSettings",
  account: "manageAccount"
};

// Check if a role has the given permission
export const hasPermission = (role, permission) => {
  return permissions[role]?.[permission] === true;
};

// Check if a role can open a page
export const canAccessPage = (role, page) => {
  const permission = pagePermissions[page];

  if (!permission) return false;

  return hasPermission(role, permission);
};
