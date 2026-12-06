export const settingsNavigation = [
  {
    id: "general",
    label: "General Settings",
    description: "Business information",
    icon: "Building2"
  },
  {
    id: "billing",
    label: "Billing Settings",
    description: "Invoices and payments",
    icon: "ReceiptText"
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Notification preferences",
    icon: "Bell"
  },
  {
    id: "repairs",
    label: "Repair Settings",
    description: "Repair ticket preferences",
    icon: "Wrench"
  },
  {
    id: "security",
    label: "Account & Security",
    description: "Password management",
    icon: "ShieldCheck"
  }
];

export const settingsData = {
  general: {
    businessName: "FixTech",
    email: "support@fixtech.com",
    phone: "+961 70 123 456",
    address: "Lebanon",
    website: "",
    openingTime: "09:00",
    closingTime: "18:00"
  },

  billing: {
    currency: "USD",
    invoicePrefix: "INV",
    paymentPrefix: "PAY",
    invoiceFooter: "Thank you for choosing FixTech.",

    paymentMethods: {
      cash: true,
      card: true,
      whish: true
    }
  },

  notifications: {
    whatsapp: true,
    email: true,
    lowStock: true,
    readyForPickup: true,
    newRepair: true,
    paymentReceived: true
  },

  repairs: {
    ticketPrefix: "REP",
    defaultPriority: "Medium",
    defaultCapacity: 6,
    aiSuggestions: true
  }
};

export const currencies = [
  {
    value: "USD",
    label: "USD - US Dollar"
  },
  {
    value: "LBP",
    label: "LBP - Lebanese Pound"
  }
];

export const paymentMethods = [
  {
    id: "cash",
    label: "Cash",
    description: "Accept cash payments."
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    description: "Accept card payments."
  },
  {
    id: "whish",
    label: "Whish Money",
    description: "Accept Whish Money transfers."
  }
];

export const notificationOptions = [
  {
    id: "whatsapp",
    label: "WhatsApp Notifications",
    description: "Allow customer updates through WhatsApp."
  },
  {
    id: "email",
    label: "Email Notifications",
    description: "Allow customer updates through email."
  },
  {
    id: "lowStock",
    label: "Low Stock Alerts",
    description: "Notify administrators when inventory is low."
  },
  {
    id: "readyForPickup",
    label: "Ready for Pickup",
    description: "Notify customers when repairs are ready."
  },
  {
    id: "newRepair",
    label: "New Repair Tickets",
    description: "Notify employees when new repairs are registered."
  },
  {
    id: "paymentReceived",
    label: "Payment Notifications",
    description: "Notify relevant users when payments are recorded."
  }
];