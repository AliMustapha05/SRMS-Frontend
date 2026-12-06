export const loginPageData = {
  shop: {
    name: "FixTech",
    tagline: "Repair & Support",
  },

  branding: {
    badge: "Employee Workspace",
    title: "Smarter repairs.",
    highlightedTitle: "Better service.",
    description:
      "Manage repair requests, track progress, and deliver exceptional customer service from one powerful workspace.",
  },

  features: [
    {
      id: 1,
      icon: "shield",
      title: "Secure employee access",
    },
    {
      id: 2,
      icon: "wrench",
      title: "Centralized repair management",
    },
  ],

  form: {
    eyebrow: "EMPLOYEE PORTAL",
    title: "Welcome back",
    description:
      "Sign in with your employee credentials to access your workspace.",
    emailLabel: "Work email",
    emailPlaceholder: "name@company.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    submitText: "Sign In",
    backText: "Back to website",
    helpText:
      "Employee accounts are managed by your administrator. Contact your admin if you need access.",
  },

  // Demo accounts for testing the three employee interfaces
  demoAccounts: {
    title: "Demo accounts",
    description: "Click an account to fill in its credentials.",
    accounts: [
      {
        id: 1,
        role: "Admin",
        email: "admin@fixtech.com",
        password: "Admin@2026"
      },
      {
        id: 2,
        role: "Cashier",
        email: "mohamed@fixtech.com",
        password: "Cashier@2026"
      },
      {
        id: 3,
        role: "Technician",
        email: "omar@fixtech.com",
        password: "Tech@2026"
      }
    ]
  }
};