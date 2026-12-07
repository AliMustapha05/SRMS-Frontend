import { devicesData } from "./devicesData";
import { employeesData } from "./employeesData";

import {
  repairsData,
  finishedRepairStatuses
} from "./repairsData";

import { technicianNavigation } from "./navigationData";

// Technician sidebar navigation
export { technicianNavigation };

// Temporary technician until authentication is connected
export const technicianInfo = employeesData.find(
  (employee) => employee.id === "TECH-001"
);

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

// Repairs the technician is still working on
export const getTechnicianActiveRepairs = (
  technicianId,
  repairs = repairsData
) => {
  return sortRepairsByPriority(
    getTechnicianAssignedRepairs(technicianId, repairs).filter(
      (repair) =>
        !finishedRepairStatuses.includes(repair.status) &&
        repair.status !== "Cancelled"
    )
  );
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

// Calculate technician dashboard statistics
export const getTechnicianDashboardStats = (
  technicianId,
  repairs = repairsData
) => {
  const activeRepairs = getTechnicianActiveRepairs(
    technicianId,
    repairs
  );

  const completedRepairs = getTechnicianCompletedRepairs(
    technicianId,
    repairs
  );

  // Count active repairs with the given statuses
  const countStatus = (...statuses) =>
    activeRepairs.filter((repair) =>
      statuses.includes(repair.status)
    ).length;

  return [
    {
      id: 1,
      title: "Assigned Repairs",
      value: activeRepairs.length,
      icon: "Wrench",
      color: "blue",
      description: "Active repair tickets"
    },
    {
      id: 2,
      title: "Awaiting Inspection",
      value: countStatus("Received", "Pending Inspection"),
      icon: "Clock3",
      color: "orange",
      description: "Devices to diagnose"
    },
    {
      id: 3,
      title: "In Progress",
      value: countStatus("In Progress"),
      icon: "Settings",
      color: "purple",
      description: "Repairs being worked on"
    },
    {
      id: 4,
      title: "Waiting for Parts",
      value: countStatus("Waiting for Parts"),
      icon: "Package",
      color: "orange",
      description: "Repairs on hold for parts"
    },
    {
      id: 5,
      title: "High Priority",
      value: activeRepairs.filter(
        (repair) => repair.priority === "High"
      ).length,
      icon: "TriangleAlert",
      color: "red",
      description: "Urgent active repairs"
    },
    {
      id: 6,
      title: "Completed Repairs",
      value: completedRepairs.length,
      icon: "CircleCheck",
      color: "green",
      description: "Finished repair tickets"
    }
  ];
};

// Calculate technician workload
export const getTechnicianWorkloadSummary = (
  technician,
  repairs = repairsData
) => {
  const activeRepairs = getTechnicianActiveRepairs(
    technician?.id,
    repairs
  );

  const capacity = technician?.capacity || 0;

  const percentage = capacity
    ? Math.min(
        100,
        Math.round((activeRepairs.length / capacity) * 100)
      )
    : 0;

  const statusBreakdown = [
    "Received",
    "Pending Inspection",
    "In Progress",
    "Waiting for Parts"
  ].map((status) => ({
    status,
    count: activeRepairs.filter(
      (repair) => repair.status === status
    ).length
  }));

  const priorityBreakdown = ["High", "Medium", "Low"].map(
    (priority) => ({
      priority,
      count: activeRepairs.filter(
        (repair) => repair.priority === priority
      ).length
    })
  );

  return {
    active: activeRepairs.length,
    capacity,
    available: Math.max(0, capacity - activeRepairs.length),
    percentage,
    level:
      percentage >= 85
        ? "high"
        : percentage >= 50
          ? "medium"
          : "low",
    statusBreakdown,
    priorityBreakdown
  };
};

// Latest updates on the technician's repairs
export const getTechnicianActivity = (
  technicianId,
  repairs = repairsData,
  limit = 6
) => {
  return getTechnicianAssignedRepairs(technicianId, repairs)
    .flatMap((repair) =>
      (repair.updates || []).map((update) => ({
        ...update,
        key: `${repair.id}-${update.id}`,
        repairId: repair.id,
        deviceName: `${repair.device?.brand || ""} ${
          repair.device?.model || "Unknown Device"
        }`.trim()
      }))
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};
