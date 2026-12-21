export const paymentMethods = [
  "Cash",
  "Credit Card",
  "Whish Money",
  "Bank Transfer"
];

export const invoicesData = [
  {
    id: "INV-001",
    repairId: "REP-2026-000125",
    customerName: "Ahmed Hassan",
    deviceName: "iPhone 14",
    items: [
      { description: "Screen replacement", quantity: 1, price: 65 },
      { description: "Repair labor", quantity: 1, price: 25 },
      { description: "Diagnostic fee", quantity: 1, price: 10 }
    ],
    discount: 0,
    createdAt: "2026-12-05",
    createdBy: "Mohamed Khaled"
  },
  {
    id: "INV-002",
    repairId: "REP-2026-000124",
    customerName: "Omar Khaled",
    deviceName: "Dell Inspiron 15",
    items: [
      { description: "SSD replacement", quantity: 1, price: 100 },
      { description: "Repair labor", quantity: 1, price: 50 }
    ],
    discount: 0,
    createdAt: "2026-12-02",
    createdBy: "Mohamed Khaled"
  },
  {
    id: "INV-003",
    repairId: "REP-2026-000123",
    customerName: "Ali Rahman",
    deviceName: "HP Pavilion",
    items: [
      { description: "Hardware repair", quantity: 1, price: 80 }
    ],
    discount: 0,
    createdAt: "2026-12-03",
    createdBy: "Mohamed Khaled"
  },
  {
    id: "INV-004",
    repairId: "REP-2026-000118",
    customerName: "Hassan Fadel",
    deviceName: "Asus ROG G15",
    items: [
      { description: "Power supply replacement", quantity: 1, price: 35 },
      { description: "Repair labor", quantity: 1, price: 85 }
    ],
    discount: 0,
    createdAt: "2026-12-04",
    createdBy: "Mohamed Khaled"
  },
  {
    id: "INV-005",
    repairId: "REP-2026-000121",
    customerName: "Lina Karam",
    deviceName: "Samsung Galaxy S24",
    items: [
      { description: "Battery replacement", quantity: 1, price: 50 }
    ],
    discount: 0,
    createdAt: "2026-12-05",
    createdBy: "Mohamed Khaled"
  }
];

export const paymentsData = [
  {
    id: "PAY-001",
    invoiceId: "INV-001",
    amount: 40,
    method: "Cash",
    date: "2026-12-05",
    receivedBy: "Mohamed Khaled"
  },
  {
    id: "PAY-002",
    invoiceId: "INV-002",
    amount: 100,
    method: "Cash",
    date: "2026-12-02",
    receivedBy: "Mohamed Khaled"
  },
  {
    id: "PAY-003",
    invoiceId: "INV-002",
    amount: 50,
    method: "Credit Card",
    date: "2026-12-03",
    receivedBy: "Mohamed Khaled"
  },
  {
    id: "PAY-004",
    invoiceId: "INV-004",
    amount: 120,
    method: "Whish Money",
    date: "2026-12-04",
    receivedBy: "Mohamed Khaled"
  },
  {
    id: "PAY-005",
    invoiceId: "INV-005",
    amount: 20,
    method: "Cash",
    date: "2026-12-05",
    receivedBy: "Mohamed Khaled"
  }
];

// Format money
export const formatMoney = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);
};

// Format billing date
export const formatBillingDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit"
  });
};

// Get invoice subtotal
export const getInvoiceSubtotal = (invoice) => {
  return invoice.items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );
};

// Get invoice total
export const getInvoiceTotal = (invoice) => {
  return Math.max(
    0,
    getInvoiceSubtotal(invoice) - Number(invoice.discount || 0)
  );
};

// Get invoice payments
export const getInvoicePayments = (
  invoiceId,
  payments = paymentsData
) => {
  return payments.filter(
    (payment) => payment.invoiceId === invoiceId
  );
};

// Get invoice paid
export const getInvoicePaid = (
  invoiceId,
  payments = paymentsData
) => {
  return getInvoicePayments(invoiceId, payments).reduce(
    (total, payment) => total + payment.amount,
    0
  );
};

// Get invoice balance
export const getInvoiceBalance = (
  invoice,
  payments = paymentsData
) => {
  return Math.max(
    0,
    getInvoiceTotal(invoice) -
      getInvoicePaid(invoice.id, payments)
  );
};

// Get invoice status
export const getInvoiceStatus = (
  invoice,
  payments = paymentsData
) => {
  const paid = getInvoicePaid(invoice.id, payments);
  const balance = getInvoiceBalance(invoice, payments);

  if (balance < 0.005) return "Paid";
  if (paid === 0) return "Unpaid";

  return "Partially Paid";
};

// Get invoice status class
export const getInvoiceStatusClass = (
  invoice,
  payments = paymentsData
) => {
  return getInvoiceStatus(invoice, payments)
    .toLowerCase()
    .replaceAll(" ", "-");
};

// Get billing stats
export const getBillingStats = (
  invoices = invoicesData,
  payments = paymentsData
) => {
  return {
    totalInvoices: invoices.length,

    totalInvoiced: invoices.reduce(
      (total, invoice) => total + getInvoiceTotal(invoice),
      0
    ),

    totalReceived: payments.reduce(
      (total, payment) => total + payment.amount,
      0
    ),

    outstandingBalance: invoices.reduce(
      (total, invoice) =>
        total + getInvoiceBalance(invoice, payments),
      0
    ),

    unpaidInvoices: invoices.filter(
      (invoice) =>
        getInvoiceStatus(invoice, payments) === "Unpaid"
    ).length
  };
};