import { customersData } from "./customersData";
import { devicesData } from "./devicesData";
import { repairsData } from "./repairsData";
import { employeesData } from "./employeesData";

import {
  invoicesData,
  paymentsData,
  getInvoiceBalance
} from "./billingData";

// Temporary cashier until authentication is connected
export const cashierInfo = employeesData.find(
  (employee) => employee.id === "EMP-002"
);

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

// Check if a date belongs to today
export const isToday = (date) => {
  if (!date) return false;

  const selectedDate = new Date(date);
  const today = new Date();

  return (
    selectedDate.getFullYear() === today.getFullYear() &&
    selectedDate.getMonth() === today.getMonth() &&
    selectedDate.getDate() === today.getDate()
  );
};

// Connect repairs with devices, customers and technicians
export const getCashierRepairs = () => {
  return repairsData.map((repair) => {
    const device = devicesData.find(
      (device) => device.id === repair.deviceId
    );

    const customer = customersData.find(
      (customer) => customer.id === device?.customerId
    );

    const technician = employeesData.find(
      (employee) =>
        employee.id === repair.technicianId &&
        employee.role === "Technician"
    );

    return {
      ...repair,
      device,
      customer,
      technician
    };
  });
};

// Calculate dashboard statistics
export const getCashierStats = () => {
  const todayCustomers = customersData.filter(
    (customer) => isToday(customer.createdAt)
  ).length;

  const todayRepairs = repairsData.filter(
    (repair) => isToday(repair.receivedAt)
  ).length;

  const readyForPickup = repairsData.filter(
    (repair) => repair.status === "Ready for Pickup"
  ).length;

  const todayPayments = paymentsData
    .filter((payment) => isToday(payment.date))
    .reduce(
      (total, payment) => total + Number(payment.amount),
      0
    );

  const pendingPayments = invoicesData.reduce(
    (total, invoice) =>
      total + getInvoiceBalance(invoice, paymentsData),
    0
  );

  const unassignedRepairs = repairsData.filter(
    (repair) =>
      !repair.technicianId &&
      repair.status !== "Completed" &&
      repair.status !== "Cancelled"
  ).length;

  return [
    {
      id: 1,
      title: "Today's Customers",
      value: todayCustomers,
      icon: "Users",
      color: "blue",
      description: "Customers registered today"
    },
    {
      id: 2,
      title: "Today's Repairs",
      value: todayRepairs,
      icon: "Wrench",
      color: "purple",
      description: "New repair tickets today"
    },
    {
      id: 3,
      title: "Ready for Pickup",
      value: readyForPickup,
      icon: "PackageCheck",
      color: "green",
      description: "Devices awaiting collection"
    },
    {
      id: 4,
      title: "Today's Payments",
      value: todayPayments,
      icon: "Wallet",
      color: "green",
      format: "currency",
      description: "Payments received today"
    },
    {
      id: 5,
      title: "Pending Payments",
      value: pendingPayments,
      icon: "CreditCard",
      color: "orange",
      format: "currency",
      description: "Outstanding invoice balances"
    },
    {
      id: 6,
      title: "Unassigned Repairs",
      value: unassignedRepairs,
      icon: "Clock3",
      color: "red",
      description: "Repairs awaiting assignment"
    }
  ];
};

// Latest repair tickets
export const getRecentCashierRepairs = (limit = 5) => {
  return getCashierRepairs()
    .sort(
      (a, b) =>
        new Date(b.receivedAt) - new Date(a.receivedAt)
    )
    .slice(0, limit);
};

// Devices ready for collection
export const getReadyForPickup = () => {
  return getCashierRepairs()
    .filter(
      (repair) => repair.status === "Ready for Pickup"
    )
    .sort(
      (a, b) =>
        new Date(b.updatedAt) - new Date(a.updatedAt)
    );
};

// Latest payments with invoice information
export const getRecentCashierPayments = (limit = 5) => {
  return paymentsData
    .map((payment) => {
      const invoice = invoicesData.find(
        (invoice) => invoice.id === payment.invoiceId
      );

      return {
        ...payment,
        customerName: invoice?.customerName || "Unknown",
        deviceName: invoice?.deviceName || "Unknown"
      };
    })
    .sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )
    .slice(0, limit);
};