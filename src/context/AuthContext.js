import React, {
  createContext,
  useContext,
  useState
} from "react";

import { employeesData } from "../data/employeesData";

import {
  getNavigationByRole,
  getDashboardPath,
  getRolePath
} from "../data/navigationData";

import {
  hasPermission,
  canAccessPage
} from "../data/permissionsData";

// Demonstration authentication only.
// Real authentication, password security and server-side
// authorization will be implemented in the backend phase.

const AuthContext = createContext(null);

const STORAGE_KEY = "fixtech-current-employee";

// Remove the password before sharing employee data
const getPublicEmployee = (employee) => {
  if (!employee) return null;

  const { password, ...publicEmployee } = employee;

  return publicEmployee;
};

// Restore the logged-in employee after a page refresh
const getStoredEmployeeId = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// Auth Provider component
export function AuthProvider({ children }) {

  // Local copy so account changes last for this session
  const [employees, setEmployees] = useState(employeesData);

  const [currentEmployeeId, setCurrentEmployeeId] =
    useState(getStoredEmployeeId);

  const employeeRecord = employees.find(
    (employee) =>
      employee.id === currentEmployeeId &&
      employee.active
  );

  const currentEmployee = getPublicEmployee(employeeRecord);

  const role = currentEmployee?.role || null;

  // Login with demo credentials
  const login = (email, password) => {

    const employee = employees.find(
      (item) =>
        item.email.toLowerCase() ===
        email.trim().toLowerCase()
    );

    if (!employee || employee.password !== password) {
      return {
        success: false,
        message: "Invalid email or password."
      };
    }

    if (!employee.active) {
      return {
        success: false,
        message:
          "Your account is inactive. Please contact your administrator."
      };
    }

    setCurrentEmployeeId(employee.id);

    try {
      localStorage.setItem(STORAGE_KEY, employee.id);
    } catch {
      // Storage is optional in the demo
    }

    return {
      success: true,
      employee: getPublicEmployee(employee),
      redirectTo: getDashboardPath(employee.role)
    };
  };

  // Logout
  const logout = () => {
    setCurrentEmployeeId(null);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage is optional in the demo
    }
  };

  // Update the current employee's account information
  const updateAccount = (formData) => {
    if (!employeeRecord) return;

    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === employeeRecord.id
          ? {
              ...employee,
              name: formData.name.trim(),
              phone: formData.phone.trim()
            }
          : employee
      )
    );
  };

  // Change password (demo only)
  const changePassword = (currentPassword, newPassword) => {
    if (!employeeRecord) {
      return {
        success: false,
        message: "You must be logged in."
      };
    }

    if (employeeRecord.password !== currentPassword) {
      return {
        success: false,
        message: "Current password is incorrect."
      };
    }

    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === employeeRecord.id
          ? { ...employee, password: newPassword }
          : employee
      )
    );

    return {
      success: true,
      message: "Password changed successfully."
    };
  };

  const value = {
    currentEmployee,
    role,
    isAuthenticated: Boolean(currentEmployee),

    navigation: getNavigationByRole(role),
    dashboardPath: getDashboardPath(role),

    // Build a path inside the current role's workspace
    getPath: (page) => getRolePath(role, page),

    can: (permission) => hasPermission(role, permission),
    canAccess: (page) => canAccessPage(role, page),

    login,
    logout,
    updateAccount,
    changePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to access the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
};
