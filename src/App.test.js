import { render, screen, within, fireEvent } from "@testing-library/react";
import App from "./App";

// Render the app at a specific route
const renderAt = (path) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

// Log in through the login form
const loginAs = (email, password) => {
  fireEvent.change(screen.getByLabelText(/work email/i), {
    target: { value: email }
  });

  fireEvent.change(screen.getByLabelText(/^password$/i), {
    target: { value: password }
  });

  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
};

const getSidebarLinks = () => {
  const sidebar = document.querySelector(".admin-sidebar-nav");

  return within(sidebar)
    .getAllByRole("link")
    .map((link) => link.textContent);
};

beforeEach(() => {
  localStorage.clear();
});

describe("Authentication", () => {
  test("redirects unauthenticated employees to login", () => {
    renderAt("/cashier");

    expect(
      screen.getByRole("button", { name: /sign in/i })
    ).toBeInTheDocument();
  });

  test("shows an error for invalid credentials", () => {
    renderAt("/login");

    loginAs("admin@fixtech.com", "wrong-password");

    expect(screen.getByRole("alert")).toHaveTextContent(
      /invalid email or password/i
    );
  });

  test("blocks inactive employees", () => {
    renderAt("/login");

    loginAs("sara@fixtech.com", "Tech@2026");

    expect(screen.getByRole("alert")).toHaveTextContent(
      /inactive/i
    );
  });

  test("logout returns to login page", () => {
    renderAt("/login");

    loginAs("mohamed@fixtech.com", "Cashier@2026");

    fireEvent.click(
      within(document.querySelector(".admin-sidebar-bottom"))
        .getByRole("button", { name: /logout/i })
    );

    expect(window.location.pathname).toBe("/login");
  });
});

describe("Cashier", () => {
  test("logs in to the cashier dashboard with cashier navigation", () => {
    renderAt("/login");

    loginAs("mohamed@fixtech.com", "Cashier@2026");

    expect(window.location.pathname).toBe("/cashier");

    expect(
      screen.getByRole("heading", { name: /cashier dashboard/i })
    ).toBeInTheDocument();

    expect(getSidebarLinks()).toEqual([
      "Dashboard",
      "Customers",
      "Devices",
      "Repairs",
      "Inventory",
      "Billing",
      "My Account"
    ]);
  });

  test("cannot open admin pages", () => {
    localStorage.setItem("fixtech-current-employee", "EMP-002");

    renderAt("/admin/employees");

    expect(window.location.pathname).toBe("/cashier");
  });

  test("creates a repair ticket and assigns a technician", () => {
    localStorage.setItem("fixtech-current-employee", "EMP-002");

    renderAt("/cashier/repairs");

    fireEvent.click(
      screen.getByRole("button", { name: /new repair ticket/i })
    );

    fireEvent.change(screen.getByLabelText(/customer/i), {
      target: { value: "CUS-001" }
    });

    fireEvent.change(screen.getByLabelText(/^device/i), {
      target: { value: "DEV-001" }
    });

    fireEvent.change(screen.getByLabelText(/problem description/i), {
      target: { value: "Speaker is not working." }
    });

    fireEvent.change(screen.getByLabelText(/assign technician/i), {
      target: { value: "TECH-002" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: /create repair ticket/i })
    );

    expect(screen.getAllByText("REP-2026-000126").length)
      .toBeGreaterThan(0);

    expect(
      screen.getByText(/technician assigned: ali rahman/i)
    ).toBeInTheDocument();
  });

  test("views inventory without management actions", () => {
    localStorage.setItem("fixtech-current-employee", "EMP-002");

    renderAt("/cashier/inventory");

    expect(
      screen.queryByRole("button", { name: /add part/i })
    ).not.toBeInTheDocument();
  });
});

describe("Technician", () => {
  test("logs in to the technician dashboard with technician navigation", () => {
    renderAt("/login");

    loginAs("omar@fixtech.com", "Tech@2026");

    expect(window.location.pathname).toBe("/technician");

    expect(getSidebarLinks()).toEqual([
      "Dashboard",
      "My Repairs",
      "Inventory",
      "Repair History",
      "My Account"
    ]);
  });

  test("cannot open billing or customers", () => {
    localStorage.setItem("fixtech-current-employee", "TECH-001");

    renderAt("/cashier/billing");

    expect(window.location.pathname).toBe("/technician");
  });

  test("only sees assigned repairs without customer information", () => {
    localStorage.setItem("fixtech-current-employee", "TECH-001");

    renderAt("/technician/repairs");

    const table = document.querySelector(".repair-table");

    expect(within(table).queryByText("Customer")).not.toBeInTheDocument();

    // TECH-002 repair should not be listed
    expect(
      within(table).queryByText("REP-2026-000124")
    ).not.toBeInTheDocument();

    expect(
      within(table).getByText("REP-2026-000125")
    ).toBeInTheDocument();
  });

  test("updates status, records diagnosis and uses parts", () => {
    localStorage.setItem("fixtech-current-employee", "TECH-001");

    renderAt("/technician/repairs");

    // Select repair REP-2026-000125 (iPhone 14)
    const row = screen
      .getAllByText("REP-2026-000125")
      .find((element) => element.closest("tr"))
      .closest("tr");

    fireEvent.click(within(row).getByRole("button", { name: "View" }));

    // Update status
    fireEvent.change(screen.getByLabelText(/new status/i), {
      target: { value: "Waiting for Parts" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: /update status/i })
    );

    expect(
      screen.getAllByText(/status changed to waiting for parts/i)
        .length
    ).toBeGreaterThan(0);

    // Record diagnosis
    fireEvent.change(screen.getByLabelText(/^diagnosis/i), {
      target: { value: "Charging port must be replaced." }
    });

    fireEvent.click(
      screen.getByRole("button", { name: /save diagnosis/i })
    );

    expect(screen.getByText("Diagnosis saved.")).toBeInTheDocument();

    // Add a part (USB-C Port is out of stock, iPhone Battery has 4)
    fireEvent.click(screen.getByRole("button", { name: /add part/i }));

    const partSelect = screen.getByLabelText(/spare part/i);

    expect(
      within(partSelect).queryByText(/usb-c port/i)
    ).not.toBeInTheDocument();

    fireEvent.change(partSelect, {
      target: { value: "PRT-002" }
    });

    fireEvent.change(screen.getByLabelText(/quantity/i), {
      target: { value: "5" }
    });

    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: /add part/i
      })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      /only 4 unit/i
    );

    fireEvent.change(screen.getByLabelText(/quantity/i), {
      target: { value: "2" }
    });

    fireEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: /add part/i
      })
    );

    expect(screen.getByText("× 2")).toBeInTheDocument();
  });

  test("shows completed repair history", () => {
    localStorage.setItem("fixtech-current-employee", "TECH-001");

    renderAt("/technician/history");

    const table = document.querySelector(".repair-table");

    // REP-2026-000117 is the completed DEV-009 repair
    expect(
      within(table).getByText("REP-2026-000117")
    ).toBeInTheDocument();
  });
});

describe("My Account", () => {
  test("changes the password and validates the current password", () => {
    localStorage.setItem("fixtech-current-employee", "TECH-001");

    renderAt("/technician/account");

    const fill = (label, value) =>
      fireEvent.change(screen.getByLabelText(label), {
        target: { value }
      });

    fill(/current password/i, "wrong-pass");
    fill(/^new password/i, "NewPass@2026");
    fill(/confirm new password/i, "NewPass@2026");

    fireEvent.click(
      screen.getByRole("button", { name: /^change password$/i })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      /current password is incorrect/i
    );

    fill(/current password/i, "Tech@2026");
    fill(/^new password/i, "NewPass@2026");
    fill(/confirm new password/i, "NewPass@2026");

    fireEvent.click(
      screen.getByRole("button", { name: /^change password$/i })
    );

    expect(
      screen.getByText(/password changed successfully/i)
    ).toBeInTheDocument();
  });
});

describe("Admin", () => {
  test("logs in to the admin dashboard", () => {
    renderAt("/login");

    loginAs("admin@fixtech.com", "Admin@2026");

    expect(window.location.pathname).toBe("/admin");

    expect(getSidebarLinks()).toContain("Employees");
    expect(getSidebarLinks()).toContain("Settings");
  });

  test("monitors customers without managing them", () => {
    localStorage.setItem("fixtech-current-employee", "EMP-001");

    renderAt("/admin/customers");

    expect(
      screen.queryByRole("button", { name: /add customer/i })
    ).not.toBeInTheDocument();
  });

  test("cannot open technician pages", () => {
    localStorage.setItem("fixtech-current-employee", "EMP-001");

    renderAt("/technician/repairs");

    expect(window.location.pathname).toBe("/admin");
  });
});
