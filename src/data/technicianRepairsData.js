import { devicesData } from "./devicesData";
import { employeesData } from "./employeesData";

import {
  repairsData,
  finishedRepairStatuses
} from "./repairsData";

// Technician repair helpers (mock data).
// Used by the My Repairs and Repair History pages until they are
// connected to the backend.

const priorityOrder = {
  High: 1,
  Medium: 2,
  Low: 3
};

// Sort repairs by priority, then by received date
export const sortRepairsByPriority = (repairs = []) => {
  return [...repairs].sort(
    (a, b) =>
      (priorityOrder[a.priority] || 4) -
        (priorityOrder[b.priority] || 4) ||
      new Date(a.receivedAt) - new Date(b.receivedAt)
  );
};

// Connect a repair with its device and technician.
// Customer information is not included for technicians.
export const connectTechnicianRepair = (repair) => {
  const device = devicesData.find(
    (device) => device.id === repair.deviceId
  );

  const technician = employeesData.find(
    (employee) => employee.id === repair.technicianId
  );

  return {
    ...repair,
    device,
    technician
  };
};

// All repairs assigned to a technician
export const getTechnicianAssignedRepairs = (
  technicianId,
  repairs = repairsData
) => {
  return repairs
    .filter((repair) => repair.technicianId === technicianId)
    .map(connectTechnicianRepair);
};

// Repairs finished by the technician
export const getTechnicianCompletedRepairs = (
  technicianId,
  repairs = repairsData
) => {
  return getTechnicianAssignedRepairs(technicianId, repairs)
    .filter((repair) =>
      finishedRepairStatuses.includes(repair.status)
    )
    .sort(
      (a, b) =>
        new Date(b.completedAt || b.updatedAt) -
        new Date(a.completedAt || a.updatedAt)
    );
};
