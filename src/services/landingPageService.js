import api from "./api";

// Get landing page data from the database
export async function getLandingPageData() {
  const res = await api.get("/landing");

  return res.data;
}

export const getLandingPage = getLandingPageData;

// Get repair status
export async function getRepairStatus(ticketId) {
  const res = await api.get(
    `/landing/track/${encodeURIComponent(ticketId.trim())}`
  );

  return res.data;
}
