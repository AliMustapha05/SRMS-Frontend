import { repairsData } from "./repairsData";

export const techniciansData = [
  {
    id: "T001",
    name: "Omar Khaled",
    email: "omar@example.com",
    phone: "+961 71 987 654",
    role: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "T002",
    name: "Ali Rahman",
    email: "ali@example.com",
    phone: "+961 76 555 777",
    role: "Senior Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "T003",
    name: "Rami Haddad",
    email: "rami@example.com",
    phone: "+961 70 222 333",
    role: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  },
  {
    id: "T004",
    name: "Sara Ibrahim",
    email: "sara@example.com",
    phone: "+961 76 111 222",
    role: "Technician",
    status: "Offline",
    active: false,
    capacity: 6
  },
  {
    id: "T005",
    name: "George Nassar",
    email: "george@example.com",
    phone: "+961 76 888 999",
    role: "Technician",
    status: "Online",
    active: true,
    capacity: 6
  }
];

export const technicianRoles = [
  "Technician",
  "Senior Technician"
];

export const technicianPermissions = {
  Technician:
    "Can view and manage assigned repairs, update status, add notes, and record parts used.",

  "Senior Technician":
    "Can manage assigned repairs, review repair work, and assist other technicians."
};

// Get all repairs assigned to a technician
export const getTechnicianRepairs = (technicianId) => {
  return repairsData.filter(
    (repair) => repair.technicianId === technicianId
  );
};

// Get active repair tickets
export const getActiveTechnicianRepairs = (technicianId) => {
  return getTechnicianRepairs(technicianId).filter(
    (repair) =>
      !["Completed", "Cancelled"].includes(repair.status)
  );
};

// Calculate technician workload
export const getTechnicianWorkload = (technicianId) => {
  return getActiveTechnicianRepairs(technicianId).length;
};

// Calculate workload percentage
export const getWorkloadPercentage = (technician) => {
  if (!technician.capacity) return 0;

  return Math.round(
    (getTechnicianWorkload(technician.id) /
      technician.capacity) *
      100
  );
};

// Calculate technician statistics
export const getTechnicianStats = (
  technicians = techniciansData
) => {
  const now = new Date();

  const technicianIds = new Set(
    technicians.map((technician) => technician.id)
  );

  const assignedRepairs = repairsData.filter(
    (repair) => technicianIds.has(repair.technicianId)
  );

  const completedRepairs = assignedRepairs.filter(
    (repair) => repair.status === "Completed"
  );

  const completedThisMonth = completedRepairs.filter(
    (repair) => {
      if (!repair.completedAt) return false;

      const date = new Date(repair.completedAt);

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    }
  );

  const completionTimes = completedRepairs
    .filter(
      (repair) => repair.receivedAt && repair.completedAt
    )
    .map((repair) => {
      const start = new Date(repair.receivedAt);
      const end = new Date(repair.completedAt);

      return (end - start) / (1000 * 60 * 60 * 24);
    })
    .filter(
      (days) => Number.isFinite(days) && days >= 0
    );

  const averageCompletionTime =
    completionTimes.length > 0
      ? (
          completionTimes.reduce(
            (sum, days) => sum + days,
            0
          ) / completionTimes.length
        ).toFixed(1)
      : null;

  return {
    total: technicians.length,

    active: technicians.filter(
      (technician) => technician.active
    ).length,

    inactive: technicians.filter(
      (technician) => !technician.active
    ).length,

    currentlyAssigned: technicians.filter(
      (technician) =>
        getTechnicianWorkload(technician.id) > 0
    ).length,

    completedThisMonth: completedThisMonth.length,

    averageCompletionTime
  };
};