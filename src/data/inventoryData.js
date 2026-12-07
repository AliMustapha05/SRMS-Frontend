export const inventoryCategories = [
  "Screens",
  "Batteries",
  "Charging Ports",
  "Storage",
  "Cooling",
  "Memory",
  "Accessories",
  "Other"
];

export const inventoryData = [
  {
    id: "PRT-001",
    name: "iPhone 14 Screen",
    category: "Screens",
    compatibility: "iPhone 14",
    quantity: 12,
    minimumStock: 5,
    unitCost: 45,
    sellingPrice: 65,
    supplier: "Tech Parts",
    location: "Shelf A1",
    createdAt: "2026-11-12T10:00:00",
    updatedAt: "2026-11-15T10:00:00"
  },

  ...[
    ["iPhone Battery", "Batteries", "iPhone 13 / 14", 4, 5, 20, 35, "Tech Parts", "A2"],
    ["USB-C Port", "Charging Ports", "Universal", 0, 5, 8, 15, "Mobile Parts", "A3"],
    ["Laptop SSD 512GB", "Storage", "Universal", 15, 5, 30, 45, "PC Solutions", "B1"],
    ["Laptop Fan", "Cooling", "Dell Inspiron", 2, 5, 15, 25, "PC Solutions", "B2"],
    ["Thermal Paste", "Cooling", "Universal", 18, 5, 12, 18, "PC Solutions", "B3"],
    ["Samsung S24 Screen", "Screens", "Galaxy S24", 8, 3, 70, 95, "Mobile Parts", "A4"],
    ["Laptop RAM 8GB", "Memory", "DDR4", 10, 4, 18, 30, "PC Solutions", "B4"],
    ["Samsung Battery", "Batteries", "Galaxy S24", 3, 5, 22, 35, "Mobile Parts", "A5"],
    ["Laptop Charger", "Accessories", "Dell 65W", 9, 3, 20, 35, "PC Solutions", "C1"],
    ["iPad Air Screen", "Screens", "iPad Air", 0, 3, 65, 90, "Tech Parts", "A6"],
    ["HDMI Cable", "Accessories", "Universal", 20, 5, 5, 10, "Tech Parts", "C2"]
  ].map((item, index) => ({
    id: `PRT-${String(index + 2).padStart(3, "0")}`,
    name: item[0],
    category: item[1],
    compatibility: item[2],
    quantity: item[3],
    minimumStock: item[4],
    unitCost: item[5],
    sellingPrice: item[6],
    supplier: item[7],
    location: `Shelf ${item[8]}`,
    createdAt: "2026-11-10T10:00:00",
    updatedAt: "2026-11-15T10:00:00"
  }))
];

// Calculate stock status
export const getStockStatus = (part) => {
  if (part.quantity === 0) {
    return "Out of Stock";
  }

  if (part.quantity <= part.minimumStock) {
    return "Low Stock";
  }

  return "In Stock";
};

// Get CSS class
export const getStockStatusClass = (part) => {
  return getStockStatus(part)
    .toLowerCase()
    .replaceAll(" ", "-");
};

// Calculate inventory statistics
export const getInventoryStats = (parts = inventoryData) => {
  return {
    totalParts: parts.length,

    totalUnits: parts.reduce(
      (sum, part) => sum + part.quantity,
      0
    ),

    lowStock: parts.filter(
      (part) => getStockStatus(part) === "Low Stock"
    ).length,

    outOfStock: parts.filter(
      (part) => getStockStatus(part) === "Out of Stock"
    ).length,

    totalValue: parts.reduce(
      (sum, part) => sum + part.quantity * part.unitCost,
      0
    )
  };
};

// Format prices
export const formatInventoryPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
};

// Find a part using its ID
export const getPartById = (partId) => {
  return inventoryData.find(
    (part) => part.id === partId
  );
};

// Format inventory date
export const formatInventoryDate = (date, includeTime = false) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return "—";

  const options = {
    year: "numeric",
    month: "short",
    day: "2-digit"
  };

  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  }

  return parsedDate.toLocaleString("en-US", options);
};
// Parts that can be used in repairs
export const getAvailableParts = (parts = inventoryData) => {
  return parts.filter((part) => part.quantity > 0);
};

// Connect parts used in a repair with inventory information
export const getRepairParts = (
  partsUsed = [],
  parts = inventoryData
) => {
  return partsUsed.map((item) => {
    const part = parts.find(
      (part) => part.id === item.partId
    );

    const unitPrice = part?.sellingPrice || 0;

    return {
      ...item,
      name: part?.name || "Unknown Part",
      category: part?.category || "—",
      unitPrice,
      total: unitPrice * item.quantity
    };
  });
};
