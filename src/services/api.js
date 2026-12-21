import axios from "axios";

// Backend server address
export const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,

  // Stop waiting after 10 seconds
  timeout: 10000
});

// Read the error message sent by the server
export const getErrorMessage = (err, fallback) => {
  if (err.code === "ECONNABORTED") {
    return "The server took too long to respond. Check that the backend is connected to the database.";
  }

  if (!err.response) {
    return "Cannot connect to the server. Make sure the backend is running.";
  }

  return err.response.data?.message || fallback;
};

export default api;
