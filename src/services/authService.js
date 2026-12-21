import api from "./api";

// Check the employee's email and password on the server
export async function loginEmployee(email, password) {
  const res = await api.post("/auth/login", {
    email,
    password
  });

  return res.data.employee;
}
