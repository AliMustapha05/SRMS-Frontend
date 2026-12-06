import React from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

// Protect pages by role and page permission
function ProtectedRoute({
  roles = [],
  page,
  children
}) {

  const location = useLocation();

  const {
    isAuthenticated,
    role,
    dashboardPath,
    canAccess
  } = useAuth();

  // Not logged in - go to login page
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  const allowedRole =
    roles.length === 0 || roles.includes(role);

  const allowedPage = !page || canAccess(page);

  // Logged in without access - return to own dashboard
  if (!allowedRole || !allowedPage) {
    return <Navigate to={dashboardPath} replace />;
  }

  return children;
}

export default ProtectedRoute;
