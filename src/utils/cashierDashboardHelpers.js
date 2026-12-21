// Cashier sidebar navigation
export { cashierNavigation } from "../data/navigationData";

// The cashier dashboard numbers come from the backend
// (GET /dashboard/cashier). This file only describes how they look.

// Quick actions
export const cashierQuickActions = [
  {
    id: 1,
    title: "Add Customer",
    description: "Register a new customer",
    icon: "UserPlus",
    path: "/cashier/customers",
    color: "blue"
  },
  {
    id: 2,
    title: "Add Device",
    description: "Register a customer device",
    icon: "Smartphone",
    path: "/cashier/devices",
    color: "purple"
  },
  {
    id: 3,
    title: "New Repair",
    description: "Create a repair ticket",
    icon: "Wrench",
    path: "/cashier/repairs",
    color: "orange"
  },
  {
    id: 4,
    title: "New Invoice",
    description: "Create a customer invoice",
    icon: "ReceiptText",
    path: "/cashier/billing",
    color: "green"
  }
];

// Build the statistic cards from the dashboard summary
export const getCashierStats = (summary) => {
  return [
    {
      id: 1,
      title: "Today's Customers",
      value: summary.todayCustomers,
      icon: "Users",
      color: "blue",
      description: "Customers registered today"
    },
    {
      id: 2,
      title: "Today's Repairs",
      value: summary.todayRepairs,
      icon: "Wrench",
      color: "purple",
      description: "New repair tickets today"
    },
    {
      id: 3,
      title: "Ready for Pickup",
      value: summary.readyForPickup,
      icon: "PackageCheck",
      color: "green",
      description: "Devices awaiting collection"
    },
    {
      id: 4,
      title: "Today's Payments",
      value: summary.todayPayments,
      icon: "Wallet",
      color: "green",
      format: "currency",
      description: "Payments received today"
    },
    {
      id: 5,
      title: "Pending Payments",
      value: summary.pendingPayments,
      icon: "CreditCard",
      color: "orange",
      format: "currency",
      description: "Outstanding invoice balances"
    },
    {
      id: 6,
      title: "Unassigned Repairs",
      value: summary.unassignedRepairs,
      icon: "Clock3",
      color: "red",
      description: "Repairs awaiting assignment"
    }
  ];
};
