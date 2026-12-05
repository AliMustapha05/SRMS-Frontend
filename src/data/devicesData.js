import { getRepairsByDevice } from "./repairsData";

export const deviceTypes = [
  "Smartphone",
  "Laptop",
  "Desktop",
  "Tablet",
  "Other"
];

export const devicesData = [
  {
    id: "DEV-001",
    customerId: "CUS-001",
    type: "Smartphone",
    brand: "Apple",
    model: "iPhone 14",
    serialNumber: "",
    imei: "",
    color: "Space Gray",
    createdAt: "2026-11-12T10:24:00",
    updatedAt: "2026-11-12T10:24:00"
  },

  ...[
    ["Laptop", "Dell", "Inspiron 15", "SN123456", "", "Black"],
    ["Desktop", "HP", "Pavilion", "", "", "Black"],
    ["Tablet", "Samsung", "Galaxy Tab S9", "SN654321", "", "Blue"],
    ["Smartphone", "Samsung", "Galaxy S24", "", "123456789012345", "Black"],
    ["Laptop", "Lenovo", "ThinkPad E14", "SN987654", "", "Black"],
    ["Tablet", "Apple", "iPad Air", "", "", "Blue"],
    ["Desktop", "Asus", "ROG G15", "SN112233", "", "Black"],
    ["Smartphone", "Xiaomi", "Redmi Note 13", "", "", "Blue"],
    ["Laptop", "Apple", "MacBook Air M2", "SN445566", "", "Silver"],
    ["Other", "Sony", "PlayStation 5", "SN556677", "", "White"],
    ["Smartphone", "Apple", "iPhone 15", "", "", "Black"]
  ].map((item, index) => {

    const number = index + 2;

    const date = `2026-11-${String(
      13 - number
    ).padStart(2, "0")}`;

    return {
      id: `DEV-${String(number).padStart(3, "0")}`,
      customerId: `CUS-${String(number).padStart(3, "0")}`,
      type: item[0],
      brand: item[1],
      model: item[2],
      serialNumber: item[3],
      imei: item[4],
      color: item[5],
      createdAt: `${date}T10:00:00`,
      updatedAt: `${date}T10:00:00`
    };
  })
];

// Retrieve all devices belonging to a customer
export const getDevicesByCustomer = (customerId) => {
  return devicesData.filter(
    (device) => device.customerId === customerId
  );
};

// Retrieve the current device status
export const getDeviceStatus = (device) => {

  if (!device) return "Registered";

  const repairs = getRepairsByDevice(device.id);

  if (repairs.length === 0) {
    return "Registered";
  }

  return repairs[0].status;
};

// Generate the CSS class for a device status
export const getDeviceStatusClass = (status) => {
  return (status || "Registered")
    .toLowerCase()
    .replaceAll(" ", "-");
};

// Retrieve the latest device or repair update
export const getDeviceLastUpdated = (device) => {

  if (!device) return null;

  const repairs = getRepairsByDevice(device.id);

  const dates = [
    device.createdAt,
    device.updatedAt,

    ...repairs.map(
      (repair) => repair.updatedAt || repair.receivedAt
    )
  ].filter(
    (date) =>
      date && !Number.isNaN(new Date(date).getTime())
  );

  dates.sort(
    (a, b) => new Date(b) - new Date(a)
  );

  return dates[0] || null;
};