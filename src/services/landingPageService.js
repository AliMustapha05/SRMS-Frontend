
import landingPageData from "../data/landingPageData";

// Get landing page data
export async function getLandingPageData() {
  return landingPageData;
}

export const getLandingPage = getLandingPageData;

// Get repair status
export async function getRepairStatus(ticketId) {
  throw new Error(
    "Live repair tracking is not available yet."
  );
}
