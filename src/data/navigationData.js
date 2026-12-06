// Centralized sidebar navigation for every employee role

// Admin sidebar navigation
export const adminNavigation = [
  {
    id: 1,
    label: "Dashboard",
    icon: "LayoutDashboard",
    path: "/admin"
  },
  {
    id: 2,
    label: "Customers",
    icon: "Users",
    path: "/admin/customers"
  },
  {
    id: 3,
    label: "Devices",
    icon: "Smartphone",
    path: "/admin/devices"
  },
  {
    id: 4,
    label: "Repairs",
    icon: "Wrench",
    path: "/admin/repairs"
  },
  {
    id: 5,
    label: "Inventory",
    icon: "ShoppingCart",
    path: "/admin/inventory"
  },
  {
    id: 6,
    label: "Billing",
    icon: "ReceiptText",
    path: "/admin/billing"
  },
  {
    id: 7,
    label: "Employees",
    icon: "Users",
    path: "/admin/employees"
  },
  {
    id: 8,
    label: "Settings",
    icon: "Settings",
    path: "/admin/settings"
  },
  {
    id: 9,
    label: "My Account",
    icon: "UserRound",
    path: "/admin/account"
  }
];

// Cashier sidebar navigation
export const cashierNavigation = [
  {
    id: 1,
    label: "Dashboard",
    icon: "LayoutDashboard",
    path: "/cashier"
  },
  {
    id: 2,
    label: "Customers",
    icon: "Users",
    path: "/cashier/customers"
  },
  {
    id: 3,
    label: "Devices",
    icon: "Smartphone",
    path: "/cashier/devices"
  },
  {
    id: 4,
    label: "Repairs",
    icon: "Wrench",
    path: "/cashier/repairs"
  },
  {
    id: 5,
    label: "Inventory",
    icon: "ShoppingCart",
    path: "/cashier/inventory"
  },
  {
    id: 6,
    label: "Billing",
    icon: "ReceiptText",
    path: "/cashier/billing"
  },
  {
    id: 7,
    label: "My Account",
    icon: "UserRound",
    path: "/cashier/account"
  }
];

// Technician sidebar navigation
export const technicianNavigation = [
  {
    id: 1,
    label: "Dashboard",
    icon: "LayoutDashboard",
    path: "/technician"
  },
  {
    id: 2,
    label: "My Repairs",
    icon: "Wrench",
    path: "/technician/repairs"
  },
  {
    id: 3,
    label: "Inventory",
    icon: "ShoppingCart",
    path: "/technician/inventory"
  },
  {
    id: 4,
    label: "Repair History",
    icon: "History",
    path: "/technician/history"
  },
  {
    id: 5,
    label: "My Account",
    icon: "UserRound",
    path: "/technician/account"
  }
];

const navigationByRole = {
  Admin: adminNavigation,
  Cashier: cashierNavigation,
  Technician: technicianNavigation
};

// Dashboard route for every role
export const dashboardPaths = {
  Admin: "/admin",
  Cashier: "/cashier",
  Technician: "/technician"
};

// Retrieve sidebar navigation by role
export const getNavigationByRole = (role) => {
  return navigationByRole[role] || [];
};

// Retrieve dashboard route by role
export const getDashboardPath = (role) => {
  return dashboardPaths[role] || "/login";
};

// Build a route inside the current role's workspace
export const getRolePath = (role, page = "") => {
  const dashboardPath = getDashboardPath(role);

  return page ? `${dashboardPath}/${page}` : dashboardPath;
};
