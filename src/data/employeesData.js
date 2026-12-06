export const employeeRoles = [
  "Admin",
  "Cashier",
  "Technician"
];

export const employeesData = [
  {
    id: "EMP-001",
    name: "Admin",
    email: "admin@fixtech.com",
    phone: "+961 70 123 456",
    role: "Admin",
    status: "Online",
    active: true
  },
  {
    id: "EMP-002",
    name: "Mohamed Khaled",
    email: "mohamed@fixtech.com",
    phone: "+961 71 123 456",
    role: "Cashier",
    status: "Online",
    active: true
  },
  {
    id: "EMP-003",
    name: "Nour Ahmad",
    email: "nour@fixtech.com",
    phone: "+961 76 123 456",
    role: "Cashier",
    status: "Offline",
    active: true
  },
  {
    id: "TECH-001",
    name: "Omar Khaled",
    email: "omar@example.com",
    phone: "+961 71 987 654",
    role: "Technician",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-002",
    name: "Ali Rahman",
    email: "ali@example.com",
    phone: "+961 76 555 777",
    role: "Technician",
    specialization: "Senior Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-003",
    name: "Rami Haddad",
    email: "rami@example.com",
    phone: "+961 70 222 333",
    role: "Technician",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "TECH-004",
    name: "Sara Ibrahim",
    email: "sara@example.com",
    phone: "+961 76 111 222",
    role: "Technician",
    specialization: "Technician",
    status: "Offline",
    active: false,
    capacity: 6
  },
  {
    id: "TECH-005",
    name: "George Nassar",
    email: "george@example.com",
    phone: "+961 76 888 999",
    role: "Technician",
    specialization: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  }
];

export const employeePermissions = {
  Admin:
    "Full access to the system, employees, inventory and billing.",

  Cashier:
    "Manage customers, devices, repair tickets, invoices and payments.",

  Technician:
    "Manage assigned repairs, update repair status and record parts used."
};

export const getEmployeesByRole = (
  role,
  employees = employeesData
) => {
  return employees.filter(
    (employee) => employee.role === role
  );
};

export const getEmployeeById = (id) => {
  return employeesData.find(
    (employee) => employee.id === id
  );
};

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