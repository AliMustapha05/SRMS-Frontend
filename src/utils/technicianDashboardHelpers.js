import { technicianNavigation } from "../data/navigationData";

// Technician sidebar navigation
export { technicianNavigation };

// The technician dashboard numbers come from the backend
// (GET /dashboard/technician/:id). This file only describes how they look.

// Build the statistic cards from the dashboard summary
export const getTechnicianStats = (summary) => {
  return [
    {
      id: 1,
      title: "Assigned Repairs",
      value: summary.assigned,
      icon: "Wrench",
      color: "blue",
      description: "Active repair tickets"
    },
    {
      id: 2,
      title: "Awaiting Inspection",
      value: summary.awaitingInspection,
      icon: "Clock3",
      color: "orange",
      description: "Devices to diagnose"
    },
    {
      id: 3,
      title: "In Progress",
      value: summary.inProgress,
      icon: "Settings",
      color: "purple",
      description: "Repairs being worked on"
    },
    {
      id: 4,
      title: "Waiting for Parts",
      value: summary.waitingForParts,
      icon: "Package",
      color: "orange",
      description: "Repairs on hold for parts"
    },
    {
      id: 5,
      title: "High Priority",
      value: summary.highPriority,
      icon: "TriangleAlert",
      color: "red",
      description: "Urgent active repairs"
    },
    {
      id: 6,
      title: "Completed Repairs",
      value: summary.completed,
      icon: "CircleCheck",
      color: "green",
      description: "Finished repair tickets"
    }
  ];
};
