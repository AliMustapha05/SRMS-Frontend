export const permissions = {
  Admin: {
    viewCustomers: true,
    manageCustomers: false,

    viewDevices: true,
    manageDevices: false,

    viewRepairs: true,
    createRepairs: false,
    assignTechnicians: false,
    updateRepairs: false,

    viewInventory: true,
    manageInventory: true,
    useParts: false,

    viewBilling: true,
    manageBilling: false,

    manageEmployees: true,
    manageSettings: true
  },

  Cashier: {
    viewCustomers: true,
    manageCustomers: true,

    viewDevices: true,
    manageDevices: true,

    viewRepairs: true,
    createRepairs: true,
    assignTechnicians: true,
    updateRepairs: false,

    viewInventory: true,
    manageInventory: false,
    useParts: false,

    viewBilling: true,
    manageBilling: true,

    manageEmployees: false,
    manageSettings: false
  },

  Technician: {
    viewCustomers: false,
    manageCustomers: false,

    viewDevices: true,
    manageDevices: false,

    viewRepairs: true,
    createRepairs: false,
    assignTechnicians: false,
    updateRepairs: true,

    viewInventory: true,
    manageInventory: false,
    useParts: true,

    viewBilling: false,
    manageBilling: false,

    manageEmployees: false,
    manageSettings: false
  }
};

export const hasPermission = (role, permission) => {
  return permissions[role]?.[permission] === true;
};