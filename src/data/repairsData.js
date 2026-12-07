import { employeesData } from "./employeesData";

export const repairStatuses = [
  "Received",
  "Pending Inspection",
  "In Progress",
  "Waiting for Parts",
  "Ready for Pickup",
  "Completed",
  "Cancelled"
];

// Statuses a technician is allowed to set
export const technicianStatuses = [
  "Pending Inspection",
  "In Progress",
  "Waiting for Parts",
  "Ready for Pickup"
];

// Statuses considered finished by the technician
export const finishedRepairStatuses = [
  "Ready for Pickup",
  "Completed"
];

export const repairPriorities = [
  "Low",
  "Medium",
  "High"
];

// Find employee name for repair updates
const getEmployeeName = (employeeId, fallback = "Admin") => {
  return (
    employeesData.find(
      (employee) => employee.id === employeeId
    )?.name || fallback
  );
};

// Cashier who registers repair tickets in the demo data
const receptionCashier = getEmployeeName(
  "EMP-002",
  "Cashier"
);

export const repairsData = [
  {
    id: "REP-2026-000125",
    deviceId: "DEV-001",
    technicianId: "TECH-001",
    status: "In Progress",
    priority: "Medium",
    problem: "The device does not charge properly.",
    diagnosis:
      "Charging port contains debris and two connector pins are worn.",
    repairNotes:
      "Port cleaned. Charging still unstable, port replacement recommended.",
    partsUsed: [],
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
        by: getEmployeeName("TECH-001"),
        status: "In Progress"
      },
      {
        id: 2,
        title: "Technician assigned",
        date: "2026-12-04T11:15:00",
        by: receptionCashier
      },
      {
        id: 3,
        title: "Repair ticket created",
        date: "2026-12-04T10:24:00",
        by: receptionCashier,
        status: "Received"
      }
    ]
  },

  // [device, technician, status, priority, problem, diagnosis, parts used, AI suggestions]
  ...[
    [
      "DEV-002", "TECH-002", "Waiting for Parts", "High",
      "Laptop screen is damaged.",
      "LCD panel cracked. Display cable is working correctly.",
      [],
      ["Inspect the display cable.", "Test with an external monitor.", "Replace the LCD panel."]
    ],
    [
      "DEV-003", "TECH-002", "Ready for Pickup", "Medium",
      "Computer overheating.",
      "Dust build-up in the cooling system and dried thermal paste.",
      [{ partId: "PRT-006", quantity: 1 }],
      ["Clean the fans and vents.", "Replace the thermal paste.", "Check fan speed."]
    ],
    [
      "DEV-004", "TECH-003", "Pending Inspection", "Low",
      "Touchscreen not responding.",
      "",
      [],
      ["Restart the tablet.", "Check for software updates.", "Inspect the digitizer connector."]
    ],
    [
      "DEV-005", "TECH-001", "Received", "Medium",
      "Battery drains quickly.",
      "",
      [],
      ["Check battery health.", "Review background applications.", "Test the battery under load."]
    ],
    [
      "DEV-006", "TECH-002", "Completed", "Low",
      "Operating system issue.",
      "Corrupted system files after a failed update.",
      [],
      ["Run system file repair.", "Back up user data.", "Reinstall the operating system."]
    ],
    [
      "DEV-007", "TECH-003", "In Progress", "High",
      "Tablet does not turn on.",
      "Battery is fully discharged and does not hold charge.",
      [],
      ["Charge for 30 minutes.", "Test the power button.", "Measure battery voltage."]
    ],
    [
      "DEV-008", "TECH-002", "Ready for Pickup", "Medium",
      "Power supply issue.",
      "Faulty power supply unit replaced and tested.",
      [{ partId: "PRT-010", quantity: 1 }],
      ["Test the power supply output.", "Inspect the power cable.", "Check the motherboard power connector."]
    ],
    [
      "DEV-009", "TECH-001", "Completed", "Low",
      "Charging port damaged.",
      "Charging port physically damaged. Replaced with new USB-C port.",
      [{ partId: "PRT-003", quantity: 1 }],
      ["Inspect the charging port.", "Test with another cable.", "Replace the charging port."]
    ],
    [
      "DEV-010", "TECH-004", "Cancelled", "Medium",
      "Keyboard not responding.",
      "",
      [],
      []
    ],
    [
      "DEV-011", "", "Received", "Low",
      "Device shuts down unexpectedly.",
      "",
      [],
      ["Check system temperature.", "Inspect the power supply.", "Review error logs."]
    ],
    [
      "DEV-012", "TECH-001", "In Progress", "High",
      "Phone screen is broken.",
      "Front glass and display are cracked. Touch partially working.",
      [],
      ["Inspect the display connector.", "Check the frame for damage.", "Replace the screen assembly."]
    ]
  ].map((item, index) => {
    const receivedAt = new Date(
      2026, 10, 30 - index, 10, 0
    ).toISOString();

    const updatedAt = new Date(
      2026, 10, 30 - index, 14, 0
    ).toISOString();

    const technicianName = getEmployeeName(item[1]);

    return {
      id: `REP-2026-${String(124 - index).padStart(6, "0")}`,
      deviceId: item[0],
      technicianId: item[1],
      status: item[2],
      priority: item[3],
      problem: item[4],
      diagnosis: item[5],
      repairNotes: "",
      partsUsed: item[6],
      receivedAt,
      updatedAt,

      completedAt:
        item[2] === "Completed"
          ? updatedAt
          : null,

      aiSuggestions: item[7],

      updates: [
        {
          id: 1,
          title: `Status changed to ${item[2]}`,
          date: updatedAt,
          by: item[1] ? technicianName : receptionCashier,
          status: item[2]
        },
        {
          id: 2,
          title: "Repair ticket created",
          date: receivedAt,
          by: receptionCashier,
          status: "Received"
        }
      ]
    };
  })
];

// Turn a status value into a CSS class name
export const getRepairClass = (value) => {
  return value.toLowerCase().replaceAll(" ", "-");
};

// Get repairs by device
export const getRepairsByDevice = (deviceId) => {
  return repairsData
    .filter((repair) => repair.deviceId === deviceId)
    .sort(
      (a, b) =>
        new Date(b.receivedAt) - new Date(a.receivedAt)
    );
};

// Generate the next repair ticket number
export const generateRepairId = (repairs = repairsData) => {
  const maximumNumber = repairs.reduce((maximum, repair) => {
    const number = Number(repair.id.split("-").pop());

    return Math.max(maximum, number || 0);
  }, 0);

  return `REP-${new Date().getFullYear()}-${String(
    maximumNumber + 1
  ).padStart(6, "0")}`;
};

// Create a repair update entry
export const createRepairUpdate = (
  repair,
  title,
  by,
  status
) => {
  const updates = repair.updates || [];

  const nextId =
    updates.reduce(
      (maximum, update) => Math.max(maximum, update.id),
      0
    ) + 1;

  return {
    id: nextId,
    title,
    date: new Date().toISOString(),
    by,
    ...(status ? { status } : {})
  };
};
