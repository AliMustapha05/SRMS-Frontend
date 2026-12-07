export const customersData = [
  {
    id: "CUS-001",
    name: "Ahmed Hassan",
    phone: "+961 70 123 456",
    email: "ahmed@example.com",
    address: "Beirut, Lebanon",
    whatsappSent: true,
    emailSent: true,
    createdAt: "2026-11-10T10:24:00",
    updatedAt: "2026-11-12T14:15:00"
  },

  ...[
    ["Omar Khaled", "71 987 654", "omar", "Sidon", true, false, "2026-11-08"],
    ["Ali Rahman", "76 555 777", "ali", "Beirut", true, true, "2026-11-05"],
    ["Rami Haddad", "70 222 333", "rami", "Tripoli", false, false, "2026-11-02"],
    ["Lina Karam", "71 444 555", "lina", "Baabda", true, true, "2026-10-28"],
    ["George Nassar", "76 888 999", "george", "Jounieh", true, false, "2026-10-25"],
    ["Nour Saad", "70 666 777", "nour", "Sidon", true, true, "2026-10-20"],
    ["Hassan Fadel", "71 333 222", "hassan", "Tyre", false, true, "2026-10-18"],
    ["Sara Ibrahim", "76 111 222", "sara", "Beirut", true, false, "2026-10-15"],
    ["Tarek Mansour", "70 999 888", "tarek", "Nabatieh", true, true, "2026-10-12"],
    ["Maya Khalil", "81 123 789", "maya", "Beirut", false, true, "2026-10-10"],
    ["Karim Saleh", "71 456 123", "karim", "Sidon", true, false, "2026-10-08"]
  ].map((item, index) => ({
    id: `CUS-${String(index + 2).padStart(3, "0")}`,
    name: item[0],
    phone: `+961 ${item[1]}`,
    email: `${item[2]}@example.com`,
    address: `${item[3]}, Lebanon`,
    whatsappSent: item[4],
    emailSent: item[5],
    createdAt: `${item[6]}T10:00:00`,
    updatedAt: `${item[6]}T10:00:00`
  }))
];

// Format customer date
export const formatCustomerDate = (
  date,
  includeTime = false
) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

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