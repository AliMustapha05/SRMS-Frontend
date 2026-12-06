export const repairStatuses = [
  "Received",
  "Pending Inspection",
  "In Progress",
  "Waiting for Parts",
  "Ready for Pickup",
  "Completed",
  "Cancelled"
];

export const repairPriorities = [
  "Low",
  "Medium",
  "High"
];

export const repairsData = [
  {
    id: "REP-2026-000125",
    deviceId: "DEV-001",
    technicianId: "TECH-001",
    status: "In Progress",
    priority: "Medium",
    problem: "The device does not charge properly.",
    receivedAt: "2026-12-04T10:24:00",
    updatedAt: "2026-12-05T12:30:00",
    completedAt: null,

    aiSuggestions: [
      "Check the charger and power adapter.",
      "Inspect the charging port.",
      "Test the battery."
    ],

    updates: [
      {
        id: 1,
        title: "Status changed to In Progress",
        date: "2026-12-05T12:30:00",
        by: "Mohammad Saleh",
        status: "In Progress"
      },
      {
        id: 2,
        title: "Technician assigned",
        date: "2026-12-04T11:15:00",
        by: "Admin"
      },
      {
        id: 3,
        title: "Repair ticket created",
        date: "2026-12-04T10:24:00",
        by: "Admin",
        status: "Received"
      }
    ]
  },

  ...[
    ["DEV-002", "TECH-002", "Waiting for Parts", "High", "Laptop screen is damaged."],
    ["DEV-003", "TECH-002", "Ready for Pickup", "Medium", "Computer overheating."],
    ["DEV-004", "TECH-003", "Pending Inspection", "Low", "Touchscreen not responding."],
    ["DEV-005", "TECH-001", "Received", "Medium", "Battery drains quickly."],
    ["DEV-006", "TECH-002", "Completed", "Low", "Operating system issue."],
    ["DEV-007", "TECH-003", "In Progress", "High", "Tablet does not turn on."],
    ["DEV-008", "TECH-002", "Ready for Pickup", "Medium", "Power supply issue."],
    ["DEV-009", "TECH-001", "Completed", "Low", "Charging port damaged."],
    ["DEV-010", "TECH-004", "Cancelled", "Medium", "Keyboard not responding."],
    ["DEV-011", "", "Received", "Low", "Device shuts down unexpectedly."],
    ["DEV-012", "TECH-001", "In Progress", "High", "Phone screen is broken."]
  ].map((item, index) => {
    const receivedAt = new Date(
      2026, 10, 30 - index, 10, 0
    ).toISOString();

    const updatedAt = new Date(
      2026, 10, 30 - index, 14, 0
    ).toISOString();

    return {
      id: `REP-2026-${String(124 - index).padStart(6, "0")}`,
      deviceId: item[0],
      technicianId: item[1],
      status: item[2],
      priority: item[3],
      problem: item[4],
      receivedAt,
      updatedAt,

      completedAt:
        item[2] === "Completed"
          ? updatedAt
          : null,

      aiSuggestions: [],

      updates: [
        {
          id: 1,
          title: `Status changed to ${item[2]}`,
          date: updatedAt,
          by: "Admin",
          status: item[2]
        },
        {
          id: 2,
          title: "Repair ticket created",
          date: receivedAt,
          by: "Admin",
          status: "Received"
        }
      ]
    };
  })
];

export const getRepairClass = (value) => {
  return value.toLowerCase().replaceAll(" ", "-");
};

export const getRepairsByDevice = (deviceId) => {
  return repairsData
    .filter((repair) => repair.deviceId === deviceId)
    .sort(
      (a, b) =>
        new Date(b.receivedAt) - new Date(a.receivedAt)
    );
};