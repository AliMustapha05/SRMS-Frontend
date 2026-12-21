// Sidebar navigation
export { adminNavigation as dashboardNavigation } from "../data/navigationData";

// The admin dashboard numbers come from the backend
// (GET /dashboard/admin). This file only describes how they look.

// Repair status chart colors
export const repairStatusColors = {
  Received: "#2f8cff",
  "Pending Inspection": "#ffc34d",
  "In Progress": "#24b47e",
  "Waiting for Parts": "#8057f5",
  "Ready for Pickup": "#12b8c8",
  Completed: "#159b68",
  Cancelled: "#ff4560"
};

// Technician workload chart colors
const technicianColors = [
  "#12b8b2",
  "#2f8cff",
  "#f59e0b",
  "#a855f7",
  "#ec4899"
];

// Add a color to every repair status
export const getRepairStatusChart = (statusCounts = []) => {
  return statusCounts.map((item) => ({
    ...item,
    color: repairStatusColors[item.name] || "#94a3b8"
  }));
};

// Add a color to every technician
export const getTechnicianWorkloadChart = (technicians = []) => {
  return technicians.map((technician, index) => ({
    ...technician,
    color: technicianColors[index % technicianColors.length]
  }));
};

// Format the recent repairs for the dashboard table
export const getRecentRepairRows = (repairs = []) => {
  return repairs.map((repair) => ({
    id: repair.id,
    device: `${repair.device?.brand || ""} ${
      repair.device?.model || ""
    }`.trim(),
    customer: repair.customer?.name || "Unknown",
    status: repair.status,
    technician: repair.technician?.name || "Unassigned",
    updated: new Date(repair.updatedAt).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }));
};

// Build the top statistic cards
export const getAdminStats = (dashboard) => {

  // Get status count
  const getStatusCount = (name) =>
    dashboard.statusCounts.find((item) => item.name === name)
      ?.value || 0;

  const totalRepairs = dashboard.statusCounts.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return [
    {
      id: 1, title: "Total Repair Tickets",
      value: totalRepairs, icon: "Wrench",
      color: "blue", ...dashboard.ticketTrend
    },
    {
      id: 2, title: "Awaiting Inspection",
      value: getStatusCount("Pending Inspection"),
      icon: "Clock3", color: "orange"
    },
    {
      id: 3, title: "In Progress",
      value: getStatusCount("In Progress"),
      icon: "Settings", color: "blue"
    },
    {
      id: 4, title: "Waiting for Parts",
      value: getStatusCount("Waiting for Parts"),
      icon: "Package", color: "purple"
    },
    {
      id: 5, title: "Ready for Pickup",
      value: getStatusCount("Ready for Pickup"),
      icon: "Check", color: "green"
    },
    {
      id: 6, title: "Delivered",
      value: getStatusCount("Completed"),
      icon: "Truck", color: "teal"
    }
  ];
};

// Build the business metric cards
export const getBusinessMetrics = (metrics) => {
  return [
    {
      id: 1,
      title: "Total Revenue (This Month)",
      value: metrics.monthlyRevenue,
      format: "currency",
      icon: "BriefcaseBusiness",
      ...metrics.revenueTrend
    },
    {
      id: 2,
      title: "Average Repair Duration",
      value: metrics.averageRepairDays ?? "—",
      suffix: metrics.averageRepairDays === null ? "" : " days",
      icon: "Clock3"
    },
    {
      id: 3,
      title: "Total Customers",
      value: metrics.totalCustomers,
      icon: "Users",
      ...metrics.customerTrend
    },
    {
      id: 4,
      title: "Pending Payments",
      value: metrics.outstandingBalance,
      format: "currency",
      icon: "CreditCard"
    }
  ];
};
