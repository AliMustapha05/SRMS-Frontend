import {
  inventoryData,
  getStockStatus
} from "./inventoryData";

import {
  invoicesData,
  paymentsData,
  getBillingStats
} from "./billingData";

import {
  techniciansData,
  getTechnicianWorkload
} from "./techniciansData";

// Admin information
export const adminInfo = {
  id: 1,
  name: "Admin",
  role: "Administrator",
  email: "admin@fixtech.com"
};

// Sidebar navigation
export const dashboardNavigation = [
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
  }
];

// Repair status chart
export const repairStatuses = [
  {
    name: "Received",
    value: 8,
    color: "#2f8cff"
  },
  {
    name: "Pending Inspection",
    value: 7,
    color: "#ffc34d"
  },
  {
    name: "In Progress",
    value: 14,
    color: "#24b47e"
  },
  {
    name: "Waiting for Parts",
    value: 5,
    color: "#8057f5"
  },
  {
    name: "Ready for Pickup",
    value: 8,
    color: "#12b8c8"
  },
  {
    name: "Completed",
    value: 14,
    color: "#159b68"
  },
  {
    name: "Cancelled",
    value: 2,
    color: "#ff4560"
  }
];

// Recent repairs
export const recentRepairs = [
  {
    id: "REP-2026-000125",
    device: "Laptop",
    customer: "Ahmad Hassan",
    status: "In Progress",
    technician: "Ahmed",
    updated: "Apr 22, 10:45 AM"
  },
  {
    id: "REP-2026-000124",
    device: "iPhone 14",
    customer: "Sara Khalil",
    status: "Waiting for Parts",
    technician: "Omar",
    updated: "Apr 22, 09:30 AM"
  },
  {
    id: "REP-2026-000123",
    device: "Desktop",
    customer: "Ali Mansour",
    status: "Ready for Pickup",
    technician: "Ali",
    updated: "Apr 22, 09:15 AM"
  },
  {
    id: "REP-2026-000122",
    device: "Samsung S23",
    customer: "Maya Ahmad",
    status: "Pending Inspection",
    technician: "Unassigned",
    updated: "Apr 22, 08:50 AM"
  },
  {
    id: "REP-2026-000121",
    device: "iPad",
    customer: "Nour Hassan",
    status: "Completed",
    technician: "Rami",
    updated: "Apr 22, 08:20 AM"
  }
];

// Low stock inventory
export const inventoryParts = inventoryData
  .filter(
    (part) => getStockStatus(part) !== "In Stock"
  )
  .map((part) => ({
    ...part,
    stock: part.quantity,
    minimum: part.minimumStock
  }))
  .sort((a, b) => a.quantity - b.quantity);

// Technician workload chart colors
const technicianColors = [
  "#12b8b2",
  "#2f8cff",
  "#f59e0b",
  "#a855f7",
  "#ec4899"
];

// Technician workload from employee and repair data
export const technicians = techniciansData.map(
  (technician, index) => ({
    id: technician.id,
    name: technician.name,

    repairs: getTechnicianWorkload(
      technician.id
    ),

    color:
      technicianColors[
        index % technicianColors.length
      ]
  })
);

// Monthly repair volume
export const monthlyRepairVolume = [
  { month: "Jan", repairs: 9 },
  { month: "Feb", repairs: 12 },
  { month: "Mar", repairs: 18 },
  { month: "Apr", repairs: 22 }
];

// Current month
const currentDate = new Date();

// Retrieve current month's payments
const currentMonthPayments = paymentsData.filter(
  (payment) => {
    const paymentDate = new Date(payment.date);

    return (
      paymentDate.getMonth() ===
        currentDate.getMonth() &&
      paymentDate.getFullYear() ===
        currentDate.getFullYear()
    );
  }
);

// Calculate weekly revenue
export const weeklyRevenue = Array.from(
  { length: 5 },
  (_, index) => {
    const weekNumber = index + 1;

    const revenue = currentMonthPayments
      .filter((payment) => {
        const paymentDate = new Date(payment.date);

        const paymentWeek = Math.ceil(
          paymentDate.getDate() / 7
        );

        return paymentWeek === weekNumber;
      })
      .reduce(
        (total, payment) =>
          total + payment.amount,
        0
      );

    return {
      week: `Week ${weekNumber}`,
      revenue
    };
  }
);

// Dashboard trends - temporary mock values
export const dashboardTrends = {
  total: {
    value: 12,
    direction: "up"
  },
  pending: {
    value: 30,
    direction: "down"
  },
  progress: {
    value: 22,
    direction: "down"
  },
  parts: {
    value: 17,
    direction: "down"
  },
  pickup: {
    value: 33,
    direction: "up"
  },
  delivered: {
    value: 27,
    direction: "up"
  }
};

// Billing statistics
const billingStats = getBillingStats(
  invoicesData,
  paymentsData
);

// Monthly revenue
const monthlyRevenue = currentMonthPayments.reduce(
  (total, payment) => total + payment.amount,
  0
);

// Business metrics
export const businessMetrics = [
  {
    id: 1,
    title: "Total Revenue (This Month)",
    value: monthlyRevenue,
    format: "currency",
    icon: "BriefcaseBusiness",
    change: 0,
    direction: "up"
  },
  {
    id: 2,
    title: "Average Repair Duration",
    value: 2.8,
    suffix: " days",
    icon: "Clock3",
    change: 25,
    direction: "down"
  },
  {
    id: 3,
    title: "Total Customers",
    value: 124,
    icon: "Users",
    change: 14,
    direction: "up"
  },
  {
    id: 4,
    title: "Pending Payments",
    value: billingStats.outstandingBalance,
    format: "currency",
    icon: "CreditCard",
    change: 0,
    direction: "up"
  }
];

// Header notifications
export const dashboardNotifications = [
  {
    id: 1,
    message: "New repair request received",
    read: false
  },
  {
    id: 2,
    message: "Repair ready for pickup",
    read: false
  },

  ...inventoryParts.map((part) => ({
    id: `stock-${part.id}`,

    message:
      part.quantity === 0
        ? `${part.name} is out of stock`
        : `${part.name} stock is low`,

    read: false
  }))
];