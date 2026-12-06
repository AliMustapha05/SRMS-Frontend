export const employeeRoles = [
  "Admin",
  "Cashier",
  "Technician"
];

// Demo passwords are used for frontend authentication only.
// Real password security will be implemented in the backend phase.
export const employeesData = [
  {
    id: "EMP-001",
    name: "Admin",
    email: "admin@fixtech.com",
    phone: "+961 70 123 456",
    role: "Admin",
    password: "Admin@2026",
    status: "Online",
    active: true
  },
  {
    id: "EMP-002",
    name: "Mohamed Khaled",
    email: "mohamed@fixtech.com",
    phone: "+961 71 123 456",
    role: "Cashier",
    password: "Cashier@2026",
    status: "Online",
    active: true
  },
  {
    id: "EMP-003",
    name: "Nour Ahmad",
    email: "nour@fixtech.com",
    phone: "+961 76 123 456",
    role: "Cashier",
    password: "Cashier@2026",
    status: "Offline",
    active: true
  },
  {
    id: "TECH-001",
    name: "Omar Khaled",
    email: "omar@fixtech.com",
    phone: "+961 71 987 654",
    role: "Technician",
    password: "Tech@2026",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-002",
    name: "Ali Rahman",
    email: "ali@fixtech.com",
    phone: "+961 76 555 777",
    role: "Technician",
    password: "Tech@2026",
    specialization: "Senior Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-003",
    name: "Rami Haddad",
    email: "rami@fixtech.com",
    phone: "+961 70 222 333",
    role: "Technician",
    password: "Tech@2026",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-004",
    name: "Sara Ibrahim",
    email: "sara@fixtech.com",
    phone: "+961 76 111 222",
    role: "Technician",
    password: "Tech@2026",
    specialization: "Technician",
    status: "Offline",
    active: false,
    capacity: 6
  },
  {
    id: "TECH-005",
    name: "George Nassar",
    email: "george@fixtech.com",
    phone: "+961 76 888 999",
    role: "Technician",
    password: "Tech@2026",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  }
];

// Role permission descriptions
export const employeePermissions = {
  Admin:
    "Monitor customers, devices, repair tickets, invoices and payments. Manage employees, inventory and system settings.",

  Cashier:
    "Register and edit customers and devices, create and edit repair tickets, assign technicians, view inventory, create invoices and record payments.",

  Technician:
    "View assigned repair tickets and related devices, update repair status, view inventory and record parts used during repairs."
};

// Retrieve employees by role
export const getEmployeesByRole = (
  role,
  employees = employeesData
) => {
  return employees.filter(
    (employee) => employee.role === role
  );
};

// Retrieve employee by ID
export const getEmployeeById = (id) => {
  return employeesData.find(
    (employee) => employee.id === id
  );
};

// Calculate employee statistics
export const getEmployeeStats = (
  employees = employeesData
) => {
  return {
    total: employees.length,

    admins: employees.filter(
      (employee) => employee.role === "Admin"
    ).length,

    cashiers: employees.filter(
      (employee) => employee.role === "Cashier"
    ).length,

    technicians: employees.filter(
      (employee) => employee.role === "Technician"
    ).length,

    active: employees.filter(
      (employee) => employee.active
    ).length,

    inactive: employees.filter(
      (employee) => !employee.active
    ).length
  };
};
// Retrieve employee by email
export const getEmployeeByEmail = (email = "") => {
  return employeesData.find(
    (employee) =>
      employee.email.toLowerCase() ===
      email.trim().toLowerCase()
  );
};
