import api from "./api";

// Get admin dashboard data
export async function getAdminDashboard() {
  const res = await api.get("/dashboard/admin");

  return res.data;
}

// Get admin header notifications
export async function getAdminNotifications() {
  const res = await api.get("/dashboard/admin/notifications");

  return res.data;
}

// Get cashier dashboard data
export async function getCashierDashboard() {
  const res = await api.get("/dashboard/cashier");

  return res.data;
}

// Get technician dashboard data
export async function getTechnicianDashboard(technicianId) {
  const res = await api.get(
    `/dashboard/technician/${technicianId}`
  );

  return res.data;
}
