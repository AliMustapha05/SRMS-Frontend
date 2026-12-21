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

import { loginEmployee } from "../services/authService";
import { getErrorMessage } from "../services/api";

// Login is checked by the backend (email + bcrypt password).
// Account changes (My Account page) are still frontend demo only
// until those pages are connected to the backend.

const AuthContext = createContext(null);

const STORAGE_KEY = "fixtech-employee";

// Restore the logged-in employee after a page refresh
const getStoredEmployee = () => {
  try {
    const storedEmployee = localStorage.getItem(STORAGE_KEY);

    return storedEmployee ? JSON.parse(storedEmployee) : null;
  } catch {
    return null;
  }
};

// Save the logged-in employee for the next page refresh
const saveEmployee = (employee) => {
  try {
    if (employee) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employee));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage is optional
  }
};

// Auth Provider component
export function AuthProvider({ children }) {

  // Employee returned by the server (without password)
  const [currentEmployee, setCurrentEmployee] =
    useState(getStoredEmployee);

  // Local copy used by the demo Change Password form
  const [employees, setEmployees] = useState(employeesData);

  const role = currentEmployee?.role || null;

  // Login with the backend
  const login = async (email, password) => {
    try {
      const employee = await loginEmployee(
        email.trim(),
        password
      );

      setCurrentEmployee(employee);
      saveEmployee(employee);

      return {
        success: true,
        employee,
        redirectTo: getDashboardPath(employee.role)
      };
    } catch (err) {
      return {
        success: false,
        message: getErrorMessage(err, "Unable to sign in.")
      };
    }
  };

  // Logout
  const logout = () => {
    setCurrentEmployee(null);
    saveEmployee(null);
  };

  // Update the current employee's account information (demo only)
  const updateAccount = (formData) => {
    if (!currentEmployee) return;

    const updatedEmployee = {
      ...currentEmployee,
      name: formData.name.trim(),
      phone: formData.phone.trim()
    };

    setCurrentEmployee(updatedEmployee);
    saveEmployee(updatedEmployee);
  };

  // Change password (demo only)
  const changePassword = (currentPassword, newPassword) => {
    const employeeRecord = employees.find(
      (employee) => employee.id === currentEmployee?.id
    );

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
